'use client'

import { Category, CATEGORY_LABELS } from '@/types/shot'

interface TabBarProps {
  categories: Category[]
  active: Category
  onChange: (cat: Category) => void
}

const CATEGORY_COLORS: Record<Category, string> = {
  shot_size: 'bg-blue-500',
  angle: 'bg-violet-500',
  lens: 'bg-teal-500',
  composition: 'bg-emerald-500',
  special: 'bg-amber-500',
  rotation: 'bg-green-500',
  tilt: 'bg-green-500',
  zoom: 'bg-green-500',
}

export default function TabBar({ categories, active, onChange }: TabBarProps) {
  return (
    <div className="flex gap-1 overflow-x-auto pb-1 scrollbar-hide">
      {categories.map((cat) => {
        const isActive = cat === active
        return (
          <button
            key={cat}
            onClick={() => onChange(cat)}
            className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-all ${
              isActive
                ? `${CATEGORY_COLORS[cat]} text-white shadow-sm`
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {CATEGORY_LABELS[cat]}
          </button>
        )
      })}
    </div>
  )
}
