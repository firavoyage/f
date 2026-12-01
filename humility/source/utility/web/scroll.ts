export function scroll_by(
  ref,
  distance: number,
  scroll_behavior: 'smooth' | 'instant' = 'instant',
) {
  let element = ref.current ?? ref
  if (!element) {
    return 
  } 

  if (abs(distance) <= 1) {
    distance = element.clientHeight * distance
  }

  element.scrollBy({
    top: distance,
    behavior: scroll_behavior,
  })
}

export function scroll_to_bottom(
  content,
  last_message,
  scroll_behavior: 'smooth' | 'instant' = 'instant',
) {
  if (!content.current || !last_message.current) {
    return
  }

  content = content.current
  last_message = last_message.current

  content.scrollTo({
    top: last_message.offsetTop,
    behavior: scroll_behavior,
  })
}
