import type { Metadata } from 'next'
import { User } from 'lucide-react'
import { PlaceholderScreen } from '@/components/hydra/placeholder-screen'

export const metadata: Metadata = {
  title: 'Профиль — HydraBloom',
}

export default function ProfilePage() {
  return (
    <PlaceholderScreen
      title="Профиль"
      icon={User}
      message="Здесь будут ваши настройки, цель на день и подписка."
    />
  )
}
