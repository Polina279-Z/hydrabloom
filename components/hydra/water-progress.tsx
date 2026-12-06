import { Droplet } from 'lucide-react'

type WaterProgressProps = {
  intakeMl: number
  goalMl: number
}

export function WaterProgress({ intakeMl, goalMl }: WaterProgressProps) {
  const percent = Math.min(100, Math.round((intakeMl / goalMl) * 100))

  return (
    <div className="flex w-full items-center gap-3 rounded-full bg-background/80 px-4 py-2.5 backdrop-blur-sm">
      <Droplet className="size-5 shrink-0 text-water" fill="currentColor" aria-hidden="true" />
      <div
        role="progressbar"
        aria-label="Выпито воды за сегодня"
        aria-valuemin={0}
        aria-valuemax={goalMl}
        aria-valuenow={Math.min(intakeMl, goalMl)}
        aria-valuetext={`${intakeMl} из ${goalMl} мл`}
        className="h-2 flex-1 overflow-hidden rounded-full bg-primary/40"
      >
        <div
          className="h-full rounded-full bg-progress transition-[width] duration-700 ease-out"
          style={{ width: `${percent}%` }}
        />
      </div>
      <p className="shrink-0 text-sm font-semibold tabular-nums text-foreground">
        {intakeMl}
        <span className="text-muted-foreground">/{goalMl} ml</span>
      </p>
    </div>
  )
}
