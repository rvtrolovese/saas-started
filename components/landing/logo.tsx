import { LayersIcon } from "lucide-react"

export function Logo() {
  return (
    <span className="flex items-center gap-2 text-base font-semibold tracking-tight">
      <LayersIcon className="size-5" aria-hidden />
      Acme
    </span>
  )
}
