import { Droplet } from 'lucide-react'

export function DewBalance({ amount }: { amount: number }) {
  return (
    <p
      aria-label={`Баланс росинок: ${amount}`}
      className="flex shrink-0 items-center gap-1.5 rounded-full bg-secondary px-3 py-1.5 text-base font-extrabold tabular-nums text-foreground shadow-sm shadow-foreground/10"
    >
      <Droplet className="size-4 text-water" fill="currentColor" aria-hidden="true" />
      {amount}
    </p>
  )
}
