// time helpers in milliseconds.

export function now() {
  return Date.now()
}

export function format(timestamp: number) {
  return new Date(timestamp).toISOString()
}

export function ago(timestamp: number) {
  let seconds = Math.max(0, Math.floor((Date.now() - timestamp) / 1000))
  if (seconds < 60) return `${seconds}s`
  let minutes = Math.floor(seconds / 60)
  if (minutes < 60) return `${minutes}m`
  let hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours}h`
  return `${Math.floor(hours / 24)}d`
}
