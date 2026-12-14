import { codicons } from 'web/icon/codicons'

export function Icon({ name }: { name: string }) {
  return (
    <svg
      className="icon"
      viewBox="0 0 16 16"
      width="1em"
      height="1em"
      fill="currentColor"
      dangerouslySetInnerHTML={{ __html: codicons[name] ?? '' }}
    />
  )
}
