'use client'

import { X } from 'lucide-react'
import { useEffect, useId, useRef, type ReactNode } from 'react'

type CozyModalProps = {
  open: boolean
  title: string
  onClose: () => void
  children?: ReactNode
  media?: ReactNode
  actions?: ReactNode
}

export function CozyModal({ open, title, onClose, children, media, actions }: CozyModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      className="m-auto w-[calc(100%-3rem)] max-w-80 rounded-4xl bg-background p-0 text-foreground shadow-2xl shadow-foreground/30 backdrop:bg-foreground/30 backdrop:backdrop-blur-[2px] open:animate-in open:fade-in-0 open:zoom-in-95"
    >
      <div className="relative flex flex-col items-center gap-3 px-6 pb-6 pt-7 text-center">
        <button
          type="button"
          onClick={onClose}
          aria-label="Закрыть"
          className="absolute right-3 top-3 flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60"
        >
          <X className="size-5" aria-hidden="true" />
        </button>
        {media}
        <h2 id={titleId} className="font-serif text-3xl font-bold leading-tight text-foreground text-balance">
          {title}
        </h2>
        {children && <div className="text-base leading-relaxed text-muted-foreground text-pretty">{children}</div>}
        {actions && <div className="mt-2 flex w-full flex-col gap-2">{actions}</div>}
      </div>
    </dialog>
  )
}
