import { Droplet } from 'lucide-react'

type AddWaterButtonProps = {
  amountMl: number
  onAdd: () => void
}

export function AddWaterButton({ amountMl, onAdd }: AddWaterButtonProps) {
  return (
    <button
      type="button"
      onClick={onAdd}
      aria-label={`Добавить ${amountMl} миллилитров воды`}
      className="flex h-16 w-full max-w-72 items-center justify-center gap-3 rounded-full bg-primary text-3xl font-bold text-primary-foreground shadow-lg shadow-foreground/25 ring-1 ring-background/60 transition-transform duration-150 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/60 active:scale-95"
    >
      <Droplet className="size-7" strokeWidth={2} aria-hidden="true" />
      <span>+{amountMl} ml</span>
    </button>
  )
}
