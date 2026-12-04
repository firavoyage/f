import { data, mkpath, read, write } from 'lib/file'

export type model_info = {
  id: string
  name: string
  popularity: number | null
  price: {
    prompt: number
    completion: number
  }
  speed: {
    ttft: number | null
    tps: number | null
  }
  capabilities: string[]
}

type model_response = {
  data?: any[]
}

type endpoint_response = {
  data?: {
    endpoints?: any[]
  }
}

type model_cache = {
  updated_at: number
  models: model_info[]
}

type model_usage = {
  count: number
  samples: number
  ttft_total: number
  tps_total: number
}

let model_cache_file = data('chat', 'model', 'index.json')
let model_usage_file = data('chat', 'model', 'usage.json')
let cache_lifetime = 24 * 60 * 60 * 1000
let max_parallel_speed_requests = 8

export async function get_model_list(key?: string) {
  let cached = read_model_cache()

  if (
    cached &&
    Date.now() - cached.updated_at < cache_lifetime &&
    cached.models.every((model) => model.popularity != null)
  ) {
    return apply_usage_stats(cached.models)
  }

  let response = await handle(() =>
    fetch('https://openrouter.ai/api/v1/models?sort=most-popular&limit=1000'),
  )

  if (is_error(response) || !response.ok) {
    return cached ? apply_usage_stats(cached.models) : []
  }

  let payload = await handle(() => response.json() as Promise<model_response>)

  if (is_error(payload) || !Array.isArray(payload.data)) {
    return cached ? apply_usage_stats(cached.models) : []
  }

  let models = map(payload.data, (value, index) =>
    read_model(value, payload.data.length - index),
  )
  await add_model_speeds(models, key)

  let next_cache = { updated_at: Date.now(), models }
  handle(() => {
    mkpath(data('chat', 'model'))
    write(model_cache_file, JSON.stringify(next_cache, null, 2))
  })

  return apply_usage_stats(models)
}

export function categorize_price(price: number | null | undefined) {
  if (price == null || !Number.isFinite(price)) return 'unknown'
  if (price <= 1) return 'cheap'
  if (price <= 10) return 'moderate'
  return 'expensive'
}

export function categorize_speed(
  speed: number | null | undefined,
  metric: 'ttft' | 'tps',
) {
  if (speed == null || !Number.isFinite(speed)) return 'unknown'

  if (metric == 'ttft') {
    if (speed <= 1) return 'fast'
    if (speed <= 3) return 'moderate'
    return 'slow'
  }

  if (speed >= 80) return 'fast'
  if (speed >= 30) return 'moderate'
  return 'slow'
}

export function record_model_usage(
  model_id: string,
  perf?: { time_to_first_token?: number; tokens_per_second?: number },
) {
  if (!model_id) return

  let usage = read_model_usage()
  let record = usage[model_id] ?? {
    count: 0,
    samples: 0,
    ttft_total: 0,
    tps_total: 0,
  }
  record.count += 1

  let ttft = perf?.time_to_first_token
  let tps = perf?.tokens_per_second
  if (Number.isFinite(ttft) && Number.isFinite(tps)) {
    record.samples += 1
    record.ttft_total += ttft!
    record.tps_total += tps!
  }
  usage[model_id] = record

  handle(() => {
    mkpath(data('chat', 'model'))
    write(model_usage_file, JSON.stringify(usage, null, 2))
  })
}

async function add_model_speeds(models: model_info[], key?: string) {
  let next_index = 0
  let workers = Array.from({ length: max_parallel_speed_requests }, async function () {
    while (next_index < models.length) {
      let model = models[next_index++]
      model.speed = await fetch_model_speed(model.id, key)
    }
  })

  await Promise.all(workers)
}

async function fetch_model_speed(model_id: string, key?: string) {
  let path = model_id.split('/').map(encodeURIComponent).join('/')
  let response = await handle(() =>
    fetch(`https://openrouter.ai/api/v1/models/${path}/endpoints`, {
      headers: key ? { Authorization: `Bearer ${key}` } : {},
    }),
  )

  if (is_error(response) || !response.ok) {
    return { ttft: null, tps: null }
  }

  let payload = await handle(() => response.json() as Promise<endpoint_response>)
  if (is_error(payload)) return { ttft: null, tps: null }

  let endpoints = payload.data?.endpoints ?? []
  let ttfts = map(
    endpoints.filter((endpoint) => endpoint.status == 0),
    (endpoint) => Number(endpoint.latency_last_30m?.p50) / 1000,
  ).filter((value) => Number.isFinite(value) && value > 0)
  let tps_values = map(
    endpoints.filter((endpoint) => endpoint.status == 0),
    (endpoint) => Number(endpoint.throughput_last_30m?.p50),
  ).filter((value) => Number.isFinite(value) && value > 0)

  return {
    ttft: median(ttfts),
    tps: median(tps_values),
  }
}

function median(values: number[]) {
  if (values.length == 0) return null
  values.sort((a, b) => a - b)
  let middle = Math.floor(values.length / 2)
  if (values.length % 2) return values[middle]
  return (values[middle - 1] + values[middle]) / 2
}

function apply_usage_stats(models: model_info[]) {
  let usage = read_model_usage()

  return map(models, (model) => {
    let record = usage[model.id]
    if (!record?.samples) return model

    return {
      ...model,
      speed: {
        ttft: model.speed.ttft ?? record.ttft_total / record.samples,
        tps: model.speed.tps ?? record.tps_total / record.samples,
      },
    }
  })
}

function read_model_usage() {
  let usage = handle(() => JSON.parse(read(model_usage_file)))
  if (is_error(usage) || !usage || typeof usage != 'object') return {}
  return usage as Record<string, model_usage>
}

function read_model(value: any, popularity: number): model_info {
  let modalities = value.architecture?.input_modalities ?? []
  let outputs = value.architecture?.output_modalities ?? []
  let parameters = value.supported_parameters ?? []

  return {
    id: value.id,
    name: value.name ?? value.id,
    popularity,
    price: {
      prompt: Number(value.pricing?.prompt ?? 0),
      completion: Number(value.pricing?.completion ?? 0),
    },
    speed: {
      ttft: null,
      tps: null,
    },
    capabilities: [
      ...modalities.map((item: string) => `in:${item}`),
      ...outputs.map((item: string) => `out:${item}`),
      ...parameters,
    ],
  }
}

function read_model_cache(): model_cache | null {
  let cached = handle(() => JSON.parse(read(model_cache_file)) as model_cache)
  if (is_error(cached) || !Array.isArray(cached.models)) return null
  return cached
}
