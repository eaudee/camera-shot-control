import { BuilderMode } from '@/types/shot'

interface ShareState {
  mode: BuilderMode
  cardIds: string[]
  rotation: number
  tilt: number
  zoom: number
}

export function encodeShareState(state: ShareState): string {
  return btoa(JSON.stringify(state))
}

export function decodeShareState(encoded: string): ShareState | null {
  try {
    const parsed = JSON.parse(atob(encoded))
    if (parsed && Array.isArray(parsed.cardIds)) {
      return {
        mode: parsed.mode || 'new',
        cardIds: parsed.cardIds,
        rotation: parsed.rotation ?? 0,
        tilt: parsed.tilt ?? 0,
        zoom: parsed.zoom ?? 0,
      }
    }
    return null
  } catch {
    return null
  }
}
