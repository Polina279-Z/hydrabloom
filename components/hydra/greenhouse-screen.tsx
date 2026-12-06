'use client'

import { Crown } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'
import { CozyModal } from '../cozy-modal'
import { DewBalance } from '../dew-balance'
import { ScreenHeader } from '../screen-header'
import { PlantShelf } from './plant-shelf'
import { PREMIUM_PRICE, SHELVES, type Plant } from './plants'
import { SeedBox } from './seed-box'

type ModalState = { kind: 'plant'; plant: Plant } | { kind: 'seeds' } | null

function PlantMedia({ plant }: { plant: Plant }) {
  return (
    <span className="relative block size-32">
      <Image src={plant.image || '/placeholder.svg'} alt="" fill sizes="128px" className="object-contain mix-blend-multiply" />
    </span>
  )
}

export function GreenhouseScreen() {
  const [modal, setModal] = useState<ModalState>(null)
  const closeModal = () => setModal(null)

  const selectedPlant = modal?.kind === 'plant' ? modal.plant : null

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <ScreenHeader title="Оранжерея" action={<DewBalance amount={47} />} />

      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-4 pb-6 pt-2">
        {SHELVES.map((plants, index) => (
          <PlantShelf key={index} plants={plants} onSelect={(plant) => setModal({ kind: 'plant', plant })} />
        ))}
        <div className="px-1 pt-2">
          <SeedBox onOpen={() => setModal({ kind: 'seeds' })} />
        </div>
      </div>

      <CozyModal
        open={selectedPlant?.status === 'locked'}
        title={selectedPlant?.name ?? ''}
        onClose={closeModal}
        media={selectedPlant && <PlantMedia plant={selectedPlant} />}
        actions={
          <>
            <button
              type="button"
              onClick={closeModal}
              className="flex h-12 items-center justify-center gap-2 rounded-full bg-progress text-base font-bold text-background shadow-md shadow-progress/40 transition-transform hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/50 active:scale-95"
            >
              <Crown className="size-5" aria-hidden="true" />
              Оформить Premium
            </button>
            <button
              type="button"
              onClick={closeModal}
              className="h-10 rounded-full text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60"
            >
              Может, позже
            </button>
          </>
        }
      >
        Это растение доступно в Premium. Оформите подписку за {PREMIUM_PRICE}
      </CozyModal>

      <CozyModal
        open={selectedPlant?.status === 'empty'}
        title="Пустой горшок"
        onClose={closeModal}
        media={selectedPlant && <PlantMedia plant={selectedPlant} />}
      >
        Здесь вырастет новое растение
      </CozyModal>

      <CozyModal
        open={selectedPlant?.status === 'grown'}
        title={selectedPlant?.name ?? ''}
        onClose={closeModal}
        media={selectedPlant && <PlantMedia plant={selectedPlant} />}
      >
        Это растение уже живёт в вашей оранжерее
      </CozyModal>

      <CozyModal open={modal?.kind === 'seeds'} title="Мои семена" onClose={closeModal}>
        Здесь будут твои семена
      </CozyModal>
    </div>
  )
}
