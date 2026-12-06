import { Flame, GlassWater } from 'lucide-react'

type DayStatsProps = {
  glasses: number
  streakDays: number
}

function pluralize(count: number, forms: [string, string, string]) {
  const mod10 = count % 10
  const mod100 = count % 100
  if (mod10 === 1 && mod100 !== 11) return forms[0]
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return forms[1]
  return forms[2]
}

export function DayStats({ glasses, streakDays }: DayStatsProps) {
  return (
    <dl className="flex w-full max-w-64 flex-col gap-1 rounded-3xl bg-background/90 px-6 py-3 text-base text-foreground shadow-md shadow-foreground/15 backdrop-blur-sm">
      <div className="flex items-center gap-2">
        <GlassWater className="size-4 text-water" aria-hidden="true" />
        <dt className="text-muted-foreground">Сегодня:</dt>
        <dd className="font-semibold" aria-live="polite">
          {glasses} {pluralize(glasses, ['стакан', 'стакана', 'стаканов'])}
        </dd>
      </div>
      <div className="flex items-center gap-2">
        <Flame className="size-4 text-accent" aria-hidden="true" />
        <dt className="text-muted-foreground">Серия:</dt>
        <dd className="font-semibold">
          {streakDays} {pluralize(streakDays, ['день', 'дня', 'дней'])}
        </dd>
      </div>
    </dl>
  )
}
