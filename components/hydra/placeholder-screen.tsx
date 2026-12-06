import type { LucideIcon } from 'lucide-react'
import { DewBalance } from './dew-balance'
import { ScreenHeader } from './screen-header'

type PlaceholderScreenProps = {
  title: string
  icon: LucideIcon
  message: string
}

export function PlaceholderScreen({ title, icon: Icon, message }: PlaceholderScreenProps) {
  return (
    <div className="flex flex-1 flex-col">
      <ScreenHeader title={title} action={<DewBalance amount={47} />} />
      <div className="flex flex-1 flex-col items-center justify-center gap-5 px-8 pb-12 text-center">
        <span className="flex size-24 items-center justify-center rounded-full bg-primary/60 text-foreground shadow-inner shadow-foreground/10">
          <Icon className="size-10" strokeWidth={1.5} aria-hidden="true" />
        </span>
        <p className="font-serif text-3xl font-bold leading-tight text-foreground text-balance">Скоро здесь</p>
        <p className="max-w-64 text-base leading-relaxed text-muted-foreground text-pretty">{message}</p>
      </div>
    </div>
  )
}
