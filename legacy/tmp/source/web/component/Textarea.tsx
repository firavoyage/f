import { Input } from '@base-ui/react/input'

type TextareaProps = {
  value: string
  set_value: (value: string) => void
  ref?: any
  [key: string]: any
}

export function Textarea({ value, set_value, className, ...props }: TextareaProps) {
  return (
    <Input
      {...props}
      render={<textarea className={className} />}
      value={value}
      onValueChange={set_value}
    />
  )
}
