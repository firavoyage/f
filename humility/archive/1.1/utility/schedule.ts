// simple delayed and repeated scheduling.

export function schedule(callback: () => any, delay: number) {
  return setTimeout(callback, delay)
}

export function repeat(callback: () => any, delay: number) {
  return setInterval(callback, delay)
}

export function cancel(handle: ReturnType<typeof setTimeout>) {
  clearTimeout(handle)
}
