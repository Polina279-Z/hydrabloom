import type { ReactNode } from 'react'

type ScreenHeaderProps = {
  title: string
  action?: ReactNode
}

export function ScreenHeader({ title, action }: ScreenHeaderProps) {
  return (
    <header className="flex items-center justify-between gap-3 px-6 pb-2 pt-6">
      <h1 className="font-serif text-5xl font-bold leading-none text-accent">{title}</h1>
      {action}
    </header>
  )
}
