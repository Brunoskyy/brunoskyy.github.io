'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

export type CopyState = 'idle' | 'copied' | 'failed'

/**
 * Copies text and reports how it went for `resetMs`, then goes back to idle.
 * Each copy restarts the timer. Where the Clipboard API is missing (insecure
 * origins, some webviews) it reports 'failed' instead of throwing.
 */
export function useCopy(resetMs = 2000) {
  const [state, setState] = useState<CopyState>('idle')
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const settle = useCallback(
    (next: CopyState) => {
      setState(next)
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setState('idle'), resetMs)
    },
    [resetMs],
  )

  const copy = useCallback(
    async (text: string) => {
      try {
        if (!navigator.clipboard?.writeText) throw new Error('Clipboard API unavailable')
        await navigator.clipboard.writeText(text)
        settle('copied')
      } catch {
        settle('failed')
      }
    },
    [settle],
  )

  return { state, copy }
}
