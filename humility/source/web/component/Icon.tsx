import 'iconify-icon'

export function Icon({ name }: { name: string }) {
  if (!name) return null

  return <iconify-icon className="icon" icon={`codicon:${name}`} />
}
