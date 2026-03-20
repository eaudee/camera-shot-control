import { create } from 'zustand'
import { ShotCard, BuilderMode } from '@/types/shot'
import { allShots } from '@/data/shots'

interface BuilderState {
  mode: BuilderMode
  droppedCards: ShotCard[]
  rotationDeg: number
  tiltDeg: number
  zoomValue: number

  setMode: (mode: BuilderMode) => void
  addCard: (cardId: string) => void
  removeCard: (cardId: string) => void
  reorderCards: (fromIndex: number, toIndex: number) => void
  setRotation: (deg: number) => void
  setTilt: (deg: number) => void
  setZoom: (val: number) => void
  clearDropZone: () => void
}

export const useBuilderStore = create<BuilderState>((set) => ({
  mode: 'new',
  droppedCards: [],
  rotationDeg: 0,
  tiltDeg: 0,
  zoomValue: 0,

  setMode: (mode) => set({ mode }),

  addCard: (cardId) =>
    set((state) => {
      if (state.droppedCards.some((c) => c.id === cardId)) return state
      const card = allShots.find((s) => s.id === cardId)
      if (!card) return state

      const updates: Partial<BuilderState> = {
        droppedCards: [...state.droppedCards, card],
      }

      // 포지션 카드 드롭 시 슬라이더 값 자동 세팅
      if (card.rotationDeg !== undefined) updates.rotationDeg = card.rotationDeg
      if (card.tiltDeg !== undefined) updates.tiltDeg = card.tiltDeg
      if (card.zoomValue !== undefined) updates.zoomValue = card.zoomValue

      return updates
    }),

  removeCard: (cardId) =>
    set((state) => ({
      droppedCards: state.droppedCards.filter((c) => c.id !== cardId),
    })),

  reorderCards: (fromIndex, toIndex) =>
    set((state) => {
      const cards = [...state.droppedCards]
      const [moved] = cards.splice(fromIndex, 1)
      cards.splice(toIndex, 0, moved)
      return { droppedCards: cards }
    }),

  setRotation: (deg) => set({ rotationDeg: deg }),
  setTilt: (deg) => set({ tiltDeg: deg }),
  setZoom: (val) => set({ zoomValue: val }),
  clearDropZone: () => set({ droppedCards: [], rotationDeg: 0, tiltDeg: 0, zoomValue: 0 }),
}))
