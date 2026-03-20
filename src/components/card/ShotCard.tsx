'use client'

import { ShotCard as ShotCardType } from '@/types/shot'
import Badge from '@/components/ui/Badge'

interface ShotCardProps {
  card: ShotCardType
  isSelected?: boolean
  onClick?: () => void
}

const CATEGORY_BADGE_VARIANT: Record<string, 'blue' | 'green' | 'amber' | 'rose' | 'default'> = {
  shot_size: 'blue',
  angle: 'default',
  lens: 'green',
  composition: 'green',
  special: 'amber',
  rotation: 'green',
  tilt: 'green',
  zoom: 'green',
}

export default function ShotCard({ card, isSelected, onClick }: ShotCardProps) {
  return (
    <button
      onClick={onClick}
      aria-label={`${card.name} ${isSelected ? '선택됨' : '선택'}`}
      aria-pressed={isSelected}
      className={`group w-full rounded-xl border p-4 text-left transition-all hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
        isSelected
          ? 'border-blue-400 bg-blue-50/50 shadow-sm ring-1 ring-blue-200'
          : 'border-gray-200 bg-white hover:border-gray-300'
      }`}
    >
      <div className="mb-2 flex items-start justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {card.abbr && (
            <Badge text={card.abbr} variant={CATEGORY_BADGE_VARIANT[card.category]} />
          )}
          <span className="text-sm font-semibold text-gray-900">{card.name}</span>
        </div>
      </div>

      <p className="mb-2 text-xs text-gray-500">{card.nameKo}</p>
      <p className="mb-3 text-xs leading-relaxed text-gray-600">{card.description}</p>

      <div className="flex flex-wrap gap-1">
        {card.promptKeywords.map((kw) => (
          <span
            key={kw}
            className="rounded bg-gray-100 px-1.5 py-0.5 text-[10px] text-gray-500"
          >
            {kw}
          </span>
        ))}
      </div>
    </button>
  )
}
