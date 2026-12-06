import type { Metadata } from 'next'
import { ChartNoAxesColumn } from 'lucide-react'
import { PlaceholderScreen } from '@/components/hydra/placeholder-screen'

export const metadata: Metadata = {
  title: 'Прогресс — HydraBloom',
}

export default function StatsPage() {
  return (
    <PlaceholderScreen
      title="Прогресс"
      icon={ChartNoAxesColumn}
      message="Здесь появится история того, сколько воды вы пили каждый день."
    />
  )
}
