'use client'

import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  TouchSensor,
  closestCenter,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import {
  SortableContext,
  horizontalListSortingStrategy,
  useSortable,
  arrayMove,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { useState } from 'react'
import { useBuilderStore } from '@/store/builderStore'
import { ShotCard } from '@/types/shot'

function SortableChip({ card, onRemove }: { card: ShotCard; onRemove: () => void }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: card.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm shadow-sm cursor-grab active:cursor-grabbing"
    >
      {card.abbr && (
        <span className="rounded bg-blue-50 px-1.5 py-0.5 text-xs font-semibold text-blue-600">
          {card.abbr}
        </span>
      )}
      <span className="font-medium text-gray-800">{card.name}</span>
      <button
        onPointerDown={(e) => e.stopPropagation()}
        onClick={(e) => {
          e.stopPropagation()
          onRemove()
        }}
        className="ml-1 flex h-5 w-5 items-center justify-center rounded-full text-gray-400 hover:bg-red-50 hover:text-red-500"
      >
        &times;
      </button>
    </div>
  )
}

function DragOverlayChip({ card }: { card: ShotCard }) {
  return (
    <div className="flex items-center gap-1.5 rounded-lg border border-blue-300 bg-blue-50 px-3 py-2 text-sm shadow-lg">
      {card.abbr && (
        <span className="rounded bg-blue-100 px-1.5 py-0.5 text-xs font-semibold text-blue-700">
          {card.abbr}
        </span>
      )}
      <span className="font-medium text-blue-800">{card.name}</span>
    </div>
  )
}

export default function DropZone() {
  const droppedCards = useBuilderStore((s) => s.droppedCards)
  const removeCard = useBuilderStore((s) => s.removeCard)
  const reorderCards = useBuilderStore((s) => s.reorderCards)
  const clearDropZone = useBuilderStore((s) => s.clearDropZone)

  const [activeCard, setActiveCard] = useState<ShotCard | null>(null)

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 150, tolerance: 5 } })
  )

  const handleDragStart = (event: DragStartEvent) => {
    const card = droppedCards.find((c) => c.id === event.active.id)
    if (card) setActiveCard(card)
  }

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveCard(null)
    const { active, over } = event
    if (!over || active.id === over.id) return

    const oldIndex = droppedCards.findIndex((c) => c.id === active.id)
    const newIndex = droppedCards.findIndex((c) => c.id === over.id)
    if (oldIndex !== -1 && newIndex !== -1) {
      reorderCards(oldIndex, newIndex)
    }
  }

  return (
    <div className="rounded-xl border-2 border-dashed border-gray-300 bg-gray-50/50 p-4">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-xs font-medium uppercase tracking-wider text-gray-400">
          Drop Zone
        </span>
        {droppedCards.length > 0 && (
          <button
            onClick={clearDropZone}
            className="text-xs text-gray-400 hover:text-red-500"
          >
            전체 삭제
          </button>
        )}
      </div>

      {droppedCards.length === 0 ? (
        <p className="py-6 text-center text-sm text-gray-400">
          위에서 카드를 클릭하거나 드래그해서 추가하세요
        </p>
      ) : (
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={droppedCards.map((c) => c.id)}
            strategy={horizontalListSortingStrategy}
          >
            <div className="flex flex-wrap gap-2">
              {droppedCards.map((card) => (
                <SortableChip
                  key={card.id}
                  card={card}
                  onRemove={() => removeCard(card.id)}
                />
              ))}
            </div>
          </SortableContext>
          <DragOverlay>
            {activeCard ? <DragOverlayChip card={activeCard} /> : null}
          </DragOverlay>
        </DndContext>
      )}
    </div>
  )
}
