'use client'

import { useState, useEffect } from 'react'
import { usePromptBuilder } from '@/hooks/usePromptBuilder'
import CopyButton from '@/components/ui/CopyButton'

export default function PromptOutput() {
  const generated = usePromptBuilder()
  const [edited, setEdited] = useState('')
  const [isEditing, setIsEditing] = useState(false)

  // 자동 생성 프롬프트가 바뀌면 편집 모드가 아닐 때 동기화
  useEffect(() => {
    if (!isEditing) {
      setEdited(generated)
    }
  }, [generated, isEditing])

  const displayText = isEditing ? edited : generated
  const isEmpty = displayText.trim().length === 0

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">
          Generated Prompt
        </span>
        <div className="flex items-center gap-2">
          {!isEmpty && (
            <>
              <button
                onClick={() => {
                  if (isEditing) {
                    setIsEditing(false)
                    setEdited(generated)
                  } else {
                    setIsEditing(true)
                  }
                }}
                className="rounded-lg px-3 py-1.5 text-xs font-medium text-gray-500 hover:bg-gray-100"
              >
                {isEditing ? '자동 모드' : '직접 편집'}
              </button>
              <CopyButton text={displayText} />
            </>
          )}
        </div>
      </div>

      {isEmpty ? (
        <div className="rounded-lg bg-gray-50 px-4 py-6 text-center text-sm text-gray-400">
          카드를 추가하면 프롬프트가 생성됩니다
        </div>
      ) : isEditing ? (
        <textarea
          value={edited}
          onChange={(e) => setEdited(e.target.value)}
          rows={3}
          className="w-full rounded-lg border border-blue-200 bg-blue-50/30 px-4 py-3 font-mono text-sm text-gray-800 outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-200"
        />
      ) : (
        <div className="rounded-lg bg-gray-50 px-4 py-3 font-mono text-sm leading-relaxed text-gray-700 select-all">
          {displayText}
        </div>
      )}
    </div>
  )
}
