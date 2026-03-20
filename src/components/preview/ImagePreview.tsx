'use client'

import { useImagePreview } from '@/hooks/useImagePreview'

export default function ImagePreview() {
  const { url, isLoading, hasError, setUrl, onLoad, onError, clear } =
    useImagePreview()

  const showImage = url.trim().length > 0

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4">
      <div className="mb-3 flex items-center gap-2">
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          onPaste={(e) => {
            const pasted = e.clipboardData.getData('text')
            if (pasted) setUrl(pasted)
          }}
          placeholder="이미지 URL을 붙여넣으세요"
          className="flex-1 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm outline-none placeholder:text-gray-400 focus:border-blue-300 focus:ring-1 focus:ring-blue-200"
        />
        {showImage && (
          <button
            onClick={clear}
            className="rounded-lg px-3 py-2 text-xs font-medium text-gray-500 hover:bg-gray-100"
          >
            지우기
          </button>
        )}
      </div>

      <div className="relative flex items-center justify-center overflow-hidden rounded-lg bg-gray-50" style={{ minHeight: 200 }}>
        {!showImage && (
          <p className="text-sm text-gray-400">이미지 미리보기</p>
        )}

        {showImage && isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-50">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-gray-300 border-t-blue-500" />
          </div>
        )}

        {showImage && hasError && (
          <div className="flex flex-col items-center gap-2 py-8">
            <span className="text-2xl">&#9888;</span>
            <p className="text-sm text-gray-500">이미지를 불러올 수 없습니다</p>
          </div>
        )}

        {showImage && !hasError && (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={url}
            alt="Preview"
            onLoad={onLoad}
            onError={onError}
            className={`max-h-[400px] w-full object-contain transition-opacity ${
              isLoading ? 'opacity-0' : 'opacity-100'
            }`}
          />
        )}
      </div>
    </div>
  )
}
