import { useMemo } from 'react'
import { useBuilderStore } from '@/store/builderStore'
import { formatPrompt } from '@/utils/promptFormatter'

export function usePromptBuilder(): string {
  const cards = useBuilderStore((s) => s.droppedCards)
  const mode = useBuilderStore((s) => s.mode)
  const rotationDeg = useBuilderStore((s) => s.rotationDeg)
  const tiltDeg = useBuilderStore((s) => s.tiltDeg)
  const zoomValue = useBuilderStore((s) => s.zoomValue)

  return useMemo(
    () => formatPrompt({ cards, mode, rotationDeg, tiltDeg, zoomValue }),
    [cards, mode, rotationDeg, tiltDeg, zoomValue]
  )
}
