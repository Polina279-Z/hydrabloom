'use client'

import { Check, Droplet, Milk, Pencil, Plus } from 'lucide-react'
import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

const MAX_CUSTOM_ML = 3000

type Preset = {
  amountMl: number
  caption: string
  icon: ReactNode
}

function GlassIcon({ fill }: { fill: number }) {
  return (
    <span
      aria-hidden="true"
      className="relative flex h-8 w-6 items-end overflow-hidden rounded-b-md rounded-t-xs border-2 border-foreground/50 bg-background/40"
    >
      <span className="w-full bg-water/80" style={{ height: `${fill}%` }} />
    </span>
  )
}

const PRESETS: Preset[] = [
  {
    amountMl: 50,
    caption: 'глоток',
    icon: <Droplet className="size-8 text-water" fill="currentColor" strokeWidth={1.5} aria-hidden="true" />,
  },
  { amountMl: 125, caption: 'полстакана', icon: <GlassIcon fill={45} /> },
  { amountMl: 250, caption: 'мой стакан', icon: <GlassIcon fill={85} /> },
  {
    amountMl: 500,
    caption: 'бутылка',
    icon: <Milk className="size-8 text-leaf" strokeWidth={1.75} aria-hidden="true" />,
  },
]

type WaterIntakeSheetProps = {
  open: boolean
  selectedAmountMl: number
  onAdd: (amountMl: number) => void
  onClose: () => void
}

export function WaterIntakeSheet({ open, selectedAmountMl, onAdd, onClose }: WaterIntakeSheetProps) {
  const titleId = useId()
  const inputId = useId()
  const sheetRef = useRef<HTMLDivElement>(null)
  const [customValue, setCustomValue] = useState('')

  const customMl = Number(customValue)
  const isCustomValid = Number.isInteger(customMl) && customMl > 0 && customMl <= MAX_CUSTOM_ML

  useEffect(() => {
    if (open) sheetRef.current?.querySelector<HTMLButtonElement>('[data-selected="true"]')?.focus()
  }, [open])

  useEffect(() => {
    if (!open) return
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open, onClose])

  function handleCustomSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!isCustomValid) return
    onAdd(customMl)
    setCustomValue('')
  }

  return (
    <div inert={!open} className="absolute inset-0 z-20">
      <button
        type="button"
        tabIndex={-1}
        aria-label="Закрыть"
        onClick={onClose}
        className={cn(
          'absolute inset-0 bg-foreground/25 transition-opacity duration-300',
          open ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
      />

      <div
        ref={sheetRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={cn(
          'absolute inset-x-0 bottom-0 flex flex-col gap-3 rounded-t-4xl bg-background px-5 pb-4 pt-2 shadow-[0_-12px_32px_-8px] shadow-foreground/30 transition-transform duration-500 ease-out motion-reduce:transition-none',
          open ? 'translate-y-0' : 'translate-y-full',
        )}
      >
        <span aria-hidden="true" className="mx-auto h-1 w-10 rounded-full bg-foreground/20" />

        <h2
          id={titleId}
          className="flex items-center justify-center gap-2 font-serif text-3xl font-bold leading-none text-foreground"
        >
          Сколько вы выпили?
          <Droplet className="size-5 text-water" fill="currentColor" aria-hidden="true" />
        </h2>

        <ul className="grid grid-cols-2 gap-3">
          {PRESETS.map((preset) => {
            const isSelected = preset.amountMl === selectedAmountMl
            return (
              <li key={preset.amountMl}>
                <button
                  type="button"
                  data-selected={isSelected}
                  onClick={() => onAdd(preset.amountMl)}
                  aria-label={`Добавить ${preset.amountMl} мл, ${preset.caption}`}
                  className={cn(
                    'relative flex h-16 w-full items-center gap-3 rounded-[20px] bg-primary px-4 text-left text-primary-foreground shadow-md shadow-foreground/15 transition-transform duration-150 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/50 active:scale-95',
                    isSelected && 'ring-[3px] ring-leaf',
                  )}
                >
                  <span className="flex size-8 shrink-0 items-center justify-center">{preset.icon}</span>
                  <span className="flex flex-col leading-tight">
                    <span className="text-lg font-extrabold tabular-nums">{preset.amountMl} мл</span>
                    <span className="text-sm font-semibold text-primary-foreground/75">{preset.caption}</span>
                  </span>
                  {isSelected && (
                    <span className="absolute -right-1.5 -top-1.5 flex size-6 items-center justify-center rounded-full bg-leaf text-background shadow-sm">
                      <Check className="size-4" strokeWidth={3} aria-hidden="true" />
                    </span>
                  )}
                </button>
              </li>
            )
          })}
        </ul>

        <form
          onSubmit={handleCustomSubmit}
          className="flex h-14 items-center gap-2 rounded-full bg-secondary pl-4 pr-1.5 shadow-inner shadow-foreground/10"
        >
          <Pencil className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
          <label htmlFor={inputId} className="shrink-0 text-base font-semibold text-muted-foreground">
            Точный объём:
          </label>
          <input
            id={inputId}
            type="number"
            inputMode="numeric"
            min={1}
            max={MAX_CUSTOM_ML}
            step={1}
            placeholder="___"
            value={customValue}
            onChange={(event) => setCustomValue(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' && (event.nativeEvent.isComposing || event.keyCode === 229)) {
                event.preventDefault()
              }
            }}
            className="w-16 min-w-0 flex-1 bg-transparent text-base font-bold tabular-nums text-foreground placeholder:text-muted-foreground focus:outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
          />
          <span className="shrink-0 text-base font-semibold text-muted-foreground">мл</span>
          <button
            type="submit"
            disabled={!isCustomValid}
            aria-label="Добавить указанный объём"
            className="flex size-11 shrink-0 items-center justify-center rounded-full bg-progress text-background shadow-md shadow-progress/40 transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/50 active:scale-95 disabled:opacity-50 disabled:hover:scale-100"
          >
            <Plus className="size-5" strokeWidth={2.5} aria-hidden="true" />
          </button>
        </form>
      </div>
    </div>
  )
}
