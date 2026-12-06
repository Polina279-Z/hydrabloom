import type { Metadata } from 'next'
import { ShoppingBasket } from 'lucide-react'
import { PlaceholderScreen } from '@/components/hydra/placeholder-screen'

export const metadata: Metadata = {
  title: 'Магазин семян — HydraBloom',
}

export default function ShopPage() {
  return (
    <PlaceholderScreen
      title="Магазин семян"
      icon={ShoppingBasket}
      message="Скоро здесь можно будет обменять росинки на новые семена."
    />
  )
}
