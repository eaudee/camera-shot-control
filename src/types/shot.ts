export type Category =
  | 'shot_size'
  | 'angle'
  | 'lens'
  | 'composition'
  | 'special'
  | 'rotation'
  | 'tilt'
  | 'zoom'

export type BuilderMode = 'new' | 'edit'

export interface ShotCard {
  id: string
  abbr?: string
  name: string
  nameKo: string
  description: string
  category: Category
  promptKeywords: string[]
  rotationDeg?: number
  tiltDeg?: number
  zoomValue?: number
}

export const CATEGORY_LABELS: Record<Category, string> = {
  shot_size: '샷 사이즈',
  angle: '앵글',
  lens: '렌즈 & 원근감',
  composition: '구도 & 프레이밍',
  special: '특수 샷 유형',
  rotation: '포지션 · Rotation',
  tilt: '포지션 · Tilt',
  zoom: '포지션 · Zoom',
}
