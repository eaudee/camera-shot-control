'use client'

import { useEffect, useState, useCallback } from 'react'
import CardGrid from '@/components/card/CardGrid'
import DropZone from '@/components/builder/DropZone'
import ParamRow from '@/components/builder/ParamRow'
import PromptOutput from '@/components/builder/PromptOutput'
import ImagePreview from '@/components/preview/ImagePreview'
import CopyButton from '@/components/ui/CopyButton'
import { useBuilderStore } from '@/store/builderStore'
import { BuilderMode } from '@/types/shot'
import { encodeShareState, decodeShareState } from '@/utils/urlShare'

export default function Home() {
  const mode = useBuilderStore((s) => s.mode)
  const setMode = useBuilderStore((s) => s.setMode)
  const addCard = useBuilderStore((s) => s.addCard)
  const droppedCards = useBuilderStore((s) => s.droppedCards)
  const rotationDeg = useBuilderStore((s) => s.rotationDeg)
  const tiltDeg = useBuilderStore((s) => s.tiltDeg)
  const zoomValue = useBuilderStore((s) => s.zoomValue)

  const [shareUrl, setShareUrl] = useState('')

  const selectedIds = new Set(droppedCards.map((c) => c.id))

  const handleCardClick = (cardId: string) => {
    if (selectedIds.has(cardId)) {
      useBuilderStore.getState().removeCard(cardId)
    } else {
      addCard(cardId)
    }
  }

  // URL 파라미터에서 상태 복원 (최초 로드)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const p = params.get('p')
    if (!p) return

    const state = decodeShareState(p)
    if (!state) return

    const store = useBuilderStore.getState()
    store.setMode(state.mode)
    store.setRotation(state.rotation)
    store.setTilt(state.tilt)
    store.setZoom(state.zoom)
    state.cardIds.forEach((id) => store.addCard(id))
  }, [])

  // 공유 URL 생성
  const handleShare = useCallback(() => {
    const encoded = encodeShareState({
      mode,
      cardIds: droppedCards.map((c) => c.id),
      rotation: rotationDeg,
      tilt: tiltDeg,
      zoom: zoomValue,
    })
    const url = `${window.location.origin}${window.location.pathname}?p=${encoded}`
    setShareUrl(url)
  }, [mode, droppedCards, rotationDeg, tiltDeg, zoomValue])

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      {/* 헤더 */}
      <header className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold tracking-tight sm:text-2xl">Camera Shot Control</h1>
          <p className="mt-1 text-sm text-gray-500">
            카메라 용어를 선택하고 조합해 AI 이미지 프롬프트를 생성하세요
          </p>
        </div>

        {/* New / Edit 탭 */}
        <div className="flex shrink-0 rounded-lg border border-gray-200 bg-white p-1">
          {(['new', 'edit'] as BuilderMode[]).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`rounded-md px-4 py-2 text-sm font-medium transition-all ${
                mode === m
                  ? 'bg-gray-900 text-white shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {m === 'new' ? 'New Image' : 'Edit Image'}
            </button>
          ))}
        </div>
      </header>

      {/* 카드 브라우저 */}
      <section className="mb-6">
        <CardGrid selectedIds={selectedIds} onCardClick={handleCardClick} />
      </section>

      {/* Edit 모드: 이미지 미리보기 + 파라미터 패널 2열 레이아웃 */}
      {mode === 'edit' ? (
        <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* 좌: 이미지 미리보기 */}
          <ImagePreview />

          {/* 우: 드롭존 + Angles + 프롬프트 */}
          <div className="flex flex-col gap-4">
            <DropZone />
            <ParamRow />
            <PromptOutput />
          </div>
        </div>
      ) : (
        <>
          {/* New 모드: 드롭존 + 프롬프트 */}
          <section className="mb-4">
            <DropZone />
          </section>
          <section className="mb-4">
            <PromptOutput />
          </section>
        </>
      )}

      {/* 공유 버튼 */}
      {droppedCards.length > 0 && (
        <section className="flex items-center gap-3">
          <button
            onClick={handleShare}
            className="rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800 transition-colors"
          >
            공유 URL 생성
          </button>
          {shareUrl && (
            <div className="flex items-center gap-2">
              <span className="max-w-md truncate rounded bg-gray-100 px-3 py-1.5 font-mono text-xs text-gray-600">
                {shareUrl}
              </span>
              <CopyButton text={shareUrl} label="URL 복사" />
            </div>
          )}
        </section>
      )}
    </div>
  )
}
