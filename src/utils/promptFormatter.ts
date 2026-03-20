import { ShotCard, BuilderMode } from '@/types/shot'

interface FormatOptions {
  cards: ShotCard[]
  mode: BuilderMode
  rotationDeg: number
  tiltDeg: number
  zoomValue: number
}

export function formatPrompt({
  cards,
  mode,
  rotationDeg,
  tiltDeg,
  zoomValue,
}: FormatOptions): string {
  // 1. 각 카드의 첫 번째 키워드 수집
  const keywords = cards
    .map((c) => c.promptKeywords[0])
    .filter(Boolean)
    .map((kw) => kw.toLowerCase())

  // 2. Edit 모드: Angles 파라미터 추가
  if (mode === 'edit') {
    if (rotationDeg !== 0) keywords.push(`rotation: ${rotationDeg}deg`)
    if (tiltDeg !== 0) keywords.push(`tilt: ${tiltDeg}deg`)
    if (zoomValue !== 0) keywords.push(`zoom: ${zoomValue > 0 ? '+' : ''}${zoomValue}`)
  }

  // 3. 중복 제거
  const unique = [...new Set(keywords)]

  // 4. 쉼표+공백으로 구분
  return unique.join(', ')
}
