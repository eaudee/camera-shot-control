import { useState, useCallback } from 'react'

interface ImagePreviewState {
  url: string
  isLoading: boolean
  hasError: boolean
  setUrl: (url: string) => void
  onLoad: () => void
  onError: () => void
  clear: () => void
}

export function useImagePreview(): ImagePreviewState {
  const [url, setUrlRaw] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [hasError, setHasError] = useState(false)

  const setUrl = useCallback((newUrl: string) => {
    setUrlRaw(newUrl)
    setHasError(false)
    if (newUrl.trim()) {
      setIsLoading(true)
    } else {
      setIsLoading(false)
    }
  }, [])

  const onLoad = useCallback(() => {
    setIsLoading(false)
    setHasError(false)
  }, [])

  const onError = useCallback(() => {
    setIsLoading(false)
    setHasError(true)
  }, [])

  const clear = useCallback(() => {
    setUrlRaw('')
    setIsLoading(false)
    setHasError(false)
  }, [])

  return { url, isLoading, hasError, setUrl, onLoad, onError, clear }
}
