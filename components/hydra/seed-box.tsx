import { ChevronRight, Package } from 'lucide-react'

export function SeedBox({ onOpen }: { onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group relative flex w-full items-center gap-4 overflow-hidden rounded-3xl bg-primary bg-cover bg-center px-5 py-4 text-left shadow-lg shadow-foreground/25 transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/50 active:scale-[0.98]"
      style={{ backgroundImage: "url('/images/wood-plank.png')" }}
    >
      <span aria-hidden="true" className="absolute inset-x-0 top-1/2 h-px bg-foreground/15" />
      <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-2 bg-foreground/15" />
      <span className="relative flex size-12 shrink-0 items-center justify-center rounded-2xl bg-background/90 text-accent shadow-sm">
        <Package className="size-6" strokeWidth={1.75} aria-hidden="true" />
      </span>
      <span className="relative flex flex-1 flex-col rounded-xl bg-background/90 px-3 py-1 shadow-sm">
        <span className="font-serif text-2xl font-bold leading-tight text-foreground">Мои семена</span>
        <span className="text-xs font-semibold text-muted-foreground">Деревянный ящик для запасов</span>
      </span>
      <ChevronRight className="relative size-5 shrink-0 text-foreground" aria-hidden="true" />
    </button>
  )
}
