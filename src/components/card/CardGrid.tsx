'use client'

import { useState } from 'react'
import { Category } from '@/types/shot'
import { shotsByCategory } from '@/data/shots'
import ShotCard from './ShotCard'
import TabBar from '@/components/ui/TabBar'

const CATEGORIES: Category[] = [
  'shot_size',
  'angle',
  'lens',
  'composition',
  'special',
  'rotation',
  'tilt',
  'zoom',
]

interface CardGridProps {
  selectedIds?: Set<string>
  onCardClick?: (cardId: string) => void
}

export default function CardGrid({ selectedIds, onCardClick }: CardGridProps) {
  const [activeCategory, setActiveCategory] = useState<Category>('shot_size')
  const cards = shotsByCategory[activeCategory]

  return (
    <div>
      <TabBar
        categories={CATEGORIES}
        active={activeCategory}
        onChange={setActiveCategory}
      />

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <ShotCard
            key={card.id}
            card={card}
            isSelected={selectedIds?.has(card.id)}
            onClick={() => onCardClick?.(card.id)}
          />
        ))}
      </div>
    </div>
  )
}
