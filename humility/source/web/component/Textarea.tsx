import { Input } from '@base-ui/react/input'

type TextareaProps = {
  value: string
  set_value: (value: string) => void
  ref?: any
  [key: string]: any
}

export function Textarea({ value, set_value, ...props }: TextareaProps) {
  return (
    <Input
      {...props}
      render={<textarea className="textarea" />}
      value={value}
      onValueChange={set_value}
    />
  )
}
