import type { Metadata } from 'next'
import { GreenhouseScreen } from '@/components/hydra/greenhouse-screen'
export const metadata: Metadata = {
  title: 'Оранжерея — HydraBloom',
}
export default function GardenPage() {
  return <GreenhouseScreen />
}
