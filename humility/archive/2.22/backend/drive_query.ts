// drive query language, filters and sort over indexed file attributes.
//
// label*='hello' ext='py' !label*='test' url|='git:' 12345<=created_at<=6789
//
//   *  contains        !  negate a token
//   |  prefix          numbers compare as numbers

import type { drive_filter, drive_query, drive_sort } from 'shared/drive'

export let query_attrs = new Set([
  'id',
  'label',
  'ext',
  'path',
  'type',
  'size',
  'hash',
  'url',
  'parent',
  'root',
  'origin',
  'import_id',
  'created_at',
  'updated_at',
  'imported_at',
])

export let numeric_attrs = new Set([
  'size',
  'created_at',
  'updated_at',
  'imported_at',
])

export let sort_fields = [
  'label',
  'ext',
  'type',
  'path',
  'size',
  'created_at',
  'updated_at',
  'imported_at',
]

let interval_pattern =
  /^(?<min>\S+)\s*<=\s*(?<attr>[a-z_]+)\s*<=\s*(?<max>\S+)$/
let compare_pattern =
  /^(?<neg>!)?(?<attr>[a-z_]+)\s*(?<op>>=|<=|>|<)\s*(?<value>\S+)$/
let match_pattern = /^(?<neg>!)?(?<attr>[a-z_]+)\s*(?<op>\*=|\|=|=)(?<value>.*)$/

function unquote(value: string) {
  let trimmed = value.trim()
  let quote = trimmed[0]

  if ((quote == "'" || quote == '"') && trimmed.endsWith(quote)) {
    return trimmed.slice(1, -1)
  }

  return trimmed
}

function to_number(value: string) {
  return Number(unquote(value))
}

export function parse_filter(token: string): drive_filter | undefined {
  let interval = interval_pattern.exec(token)

  if (interval?.groups && query_attrs.has(interval.groups.attr)) {
    let attr = interval.groups.attr
    if (!numeric_attrs.has(attr)) return

    return {
      kind: 'range',
      attr,
      min: to_number(interval.groups.min),
      max: to_number(interval.groups.max),
      negate: false,
    }
  }

  let compare = compare_pattern.exec(token)

  if (compare?.groups && query_attrs.has(compare.groups.attr)) {
    let { neg, attr, op, value } = compare.groups
    let min: number | undefined
    let max: number | undefined

    if (op == '>=') min = to_number(value)
    if (op == '>') min = to_number(value) + 1
    if (op == '<=') max = to_number(value)
    if (op == '<') max = to_number(value) - 1

    return { kind: 'range', attr, min, max, negate: !!neg }
  }

  let match = match_pattern.exec(token)

  if (!match?.groups || !query_attrs.has(match.groups.attr)) return

  let { neg, attr, op } = match.groups
  let raw = match.groups.value.trim()
  let negate = !!neg

  if (op == '*=') return { kind: 'contains', attr, value: unquote(raw), negate }
  if (op == '|=') return { kind: 'prefix', attr, value: unquote(raw), negate }

  if (numeric_attrs.has(attr)) {
    return { kind: 'eq', attr, value: to_number(raw), negate }
  }

  return { kind: 'eq', attr, value: unquote(raw), negate }
}

export function parse_query(
  text: string,
  sort: Partial<drive_sort> = {},
): drive_query {
  let filters: drive_filter[] = []

  for (let token of text.split(/\s+/)) {
    if (!token) continue
    let filter = parse_filter(token)
    if (filter) filters.push(filter)
  }

  return {
    text,
    filters,
    sort: {
      field: sort_fields.includes(sort.field ?? '') ? sort.field! : 'label',
      reverse: !!sort.reverse,
    },
  }
}

export function build_where(filters: drive_filter[]) {
  let clauses: string[] = []
  let params: any[] = []

  for (let filter of filters) {
    let clause: string

    if (filter.kind == 'eq') {
      clause = `${filter.attr} = ?`
      params.push(filter.value)
    } else if (filter.kind == 'contains') {
      clause = `${filter.attr} like ?`
      params.push(`%${filter.value}%`)
    } else if (filter.kind == 'prefix') {
      clause = `${filter.attr} like ?`
      params.push(`${filter.value}%`)
    } else {
      let parts: string[] = []

      if (filter.min != undefined) {
        parts.push(`${filter.attr} >= ?`)
        params.push(filter.min)
      }
      if (filter.max != undefined) {
        parts.push(`${filter.attr} <= ?`)
        params.push(filter.max)
      }

      clause = parts.length ? parts.join(' and ') : '1 = 1'
    }

    clauses.push(filter.negate ? `not (${clause})` : `(${clause})`)
  }

  return {
    where: clauses.length ? `where ${clauses.join(' and ')}` : '',
    params,
  }
}
