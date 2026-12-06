import { Lock } from 'lucide-react'
import Image from 'next/image'
import { cn } from '@/lib/utils'
import type { Plant } from './plants'

type PlantShelfProps = {
  plants: Plant[]
  onSelect: (plant: Plant) => void
}

function slotLabel(plant: Plant) {
  if (plant.status === 'locked') return `${plant.name}, доступно в Premium`
  return plant.name
}

export function PlantShelf({ plants, onSelect }: PlantShelfProps) {
  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-10 rounded-xl bg-primary bg-cover bg-center shadow-[0_10px_14px_-6px] shadow-foreground/40"
        style={{ backgroundImage: "url('/images/wood-plank.png')" }}
      >
        <span className="absolute inset-x-0 bottom-0 h-2 rounded-b-xl bg-foreground/15" />
      </div>

      <ul className="relative grid grid-cols-3 gap-1 px-1">
        {plants.map((plant) => {
          const isLocked = plant.status === 'locked'
          return (
            <li key={plant.id}>
              <button
                type="button"
                onClick={() => onSelect(plant)}
                aria-label={slotLabel(plant)}
                className="group flex w-full flex-col items-center rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60"
              >
                <span className="relative block aspect-square w-full transition-transform duration-200 group-hover:-translate-y-1 group-active:scale-95">
                  <Image
                    src={plant.image || '/placeholder.svg'}
                    alt=""
                    fill
                    sizes="130px"
                    className={cn(
                      'object-contain mix-blend-multiply',
                      isLocked && 'opacity-60 grayscale-[70%]',
                    )}
                  />
                  {isLocked && (
                    <span className="absolute right-2 top-2 flex size-7 items-center justify-center rounded-full bg-foreground/75 text-background shadow-md">
                      <Lock className="size-3.5" strokeWidth={2.5} aria-hidden="true" />
                    </span>
                  )}
                </span>
                <span className="-mt-3 mb-2 flex min-h-7 max-w-full items-center gap-1 rounded-full bg-background/90 px-2.5 py-0.5 text-xs font-bold leading-tight text-foreground shadow-sm">
                  {isLocked && <Lock className="size-3 shrink-0 text-muted-foreground" aria-hidden="true" />}
                  <span className="truncate">{plant.name}</span>
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
