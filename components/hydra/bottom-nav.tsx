'use client'

import { ChartNoAxesColumn, House, ShoppingBasket, Sprout, User, type LucideIcon } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

type NavItem = {
  href: string
  label: string
  icon: LucideIcon
}

const NAV_ITEMS: NavItem[] = [
  { href: '/', label: 'Главная', icon: House },
  { href: '/garden', label: 'Сад', icon: Sprout },
  { href: '/stats', label: 'Прогресс', icon: ChartNoAxesColumn },
  { href: '/shop', label: 'Магазин', icon: ShoppingBasket },
  { href: '/profile', label: 'Профиль', icon: User },
]

export function BottomNav() {
  const pathname = usePathname()

  return (
    <nav
      aria-label="Основная навигация"
      className="relative z-30 border-t bg-background px-2 pb-[max(env(safe-area-inset-bottom),0.75rem)] pt-2"
    >
      <ul className="flex items-stretch justify-between">
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href
          return (
            <li key={href} className="flex-1">
              <Link
                href={href}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'flex w-full flex-col items-center gap-1 rounded-2xl py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60',
                  isActive ? 'text-leaf' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                <span
                  className={cn(
                    'flex h-8 w-12 items-center justify-center rounded-full transition-colors',
                    isActive && 'bg-leaf/15',
                  )}
                >
                  <Icon className="size-6" strokeWidth={isActive ? 2 : 1.5} aria-hidden="true" />
                </span>
                {label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
