export type PlantStatus = 'grown' | 'locked' | 'empty'

export type Plant = {
  id: string
  name: string
  image: string
  status: PlantStatus
}

export const PREMIUM_PRICE = '149₽/мес'

export const SHELVES: Plant[][] = [
  [
    { id: 'cactus', name: 'Кактус', image: '/images/plants/cactus.png', status: 'grown' },
    { id: 'ficus', name: 'Фикус', image: '/images/plants/ficus.png', status: 'grown' },
    { id: 'mint', name: 'Мята', image: '/images/plants/mint.png', status: 'grown' },
  ],
  [
    { id: 'echeveria', name: 'Эчеверия', image: '/images/plants/echeveria.png', status: 'grown' },
    { id: 'fern', name: 'Папоротник', image: '/images/plants/fern.png', status: 'grown' },
    { id: 'orchid', name: 'Орхидея', image: '/images/plants/orchid.png', status: 'locked' },
  ],
  [
    { id: 'monstera', name: 'Монстера', image: '/images/plants/monstera.png', status: 'locked' },
    { id: 'lemon', name: 'Лимонное дерево', image: '/images/plants/lemon-tree.png', status: 'locked' },
    { id: 'empty', name: 'Пустой горшок', image: '/images/plants/empty-pot.png', status: 'empty' },
  ],
]
