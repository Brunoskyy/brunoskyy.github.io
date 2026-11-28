'use client'

import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useState } from 'react'

/*
  A file tab that copies a project's brief as a prompt. On hover or keyboard
  focus it opens a preview of the file, its lines written in one by one, so the
  reader sees what they are about to paste before they paste it.
*/

const PREVIEW_LINES = 7

export function BriefButton({ text, filename }: { text: string; filename: string }) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle')
  const [open, setOpen] = useState(false)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (state === 'idle') return
    const t = window.setTimeout(() => setState('idle'), 2000)
    return () => window.clearTimeout(t)
  }, [state])

  const copy = (e: React.MouseEvent) => {
    // The card behind is one big link to the repository; keep the click here.
    e.preventDefault()
    e.stopPropagation()
    navigator.clipboard.writeText(text).then(
      () => setState('copied'),
      () => setState('failed'),
    )
  }

  const lines = text.split('\n').slice(0, PREVIEW_LINES)
  const label =
    state === 'copied' ? 'Copied' : state === 'failed' ? 'Select it instead' : 'Copy as prompt'

  return (
    <span
      className="relative inline-flex"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onClick={copy}
        className="group border-ink/80 hover:border-accent focus-visible:border-accent inline-flex items-stretch overflow-hidden rounded-[3px] border font-mono text-[11px] leading-none tracking-wide transition-colors"
      >
        <span className="text-muted group-hover:text-ink flex items-center gap-1.5 px-2.5 py-2 transition-colors">
          <svg
            width="11"
            height="11"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z" />
            <path d="M14 3v5h5" />
          </svg>
          {filename}
        </span>
        <span
          className={`flex min-w-[9.5rem] items-center justify-center gap-1.5 px-3 py-2 uppercase transition-colors ${
            state === 'copied'
              ? 'bg-fill text-fill-ink'
              : 'bg-ink text-bg group-hover:bg-fill group-hover:text-fill-ink'
          }`}
        >
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={state}
              initial={reduce ? false : { y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={reduce ? undefined : { y: -10, opacity: 0 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className="inline-flex items-center gap-1.5"
              aria-live="polite"
            >
              {state === 'copied' ? (
                <svg
                  width="11"
                  height="11"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  aria-hidden="true"
                >
                  <path d="M5 12l5 5L20 7" />
                </svg>
              ) : (
                <span aria-hidden="true">⌘C</span>
              )}
              {label}
            </motion.span>
          </AnimatePresence>
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            aria-hidden="true"
            onClick={copy}
            initial={reduce ? false : { opacity: 0, y: 6, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={reduce ? undefined : { opacity: 0, y: 4, filter: 'blur(4px)' }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="bg-surface border-line absolute bottom-[calc(100%+10px)] left-0 z-30 hidden w-[22rem] cursor-pointer overflow-hidden rounded-[4px] border shadow-[0_18px_40px_-20px_rgb(0_0_0/0.45)] before:absolute before:inset-x-0 before:top-full before:h-3 before:content-[''] sm:block"
          >
            <div className="border-line text-muted flex items-center justify-between border-b px-3 py-2 font-mono text-[10px] tracking-wider uppercase">
              <span>{filename}</span>
              <span>{text.split('\n').length} lines · click to copy</span>
            </div>
            <pre className="relative max-h-40 overflow-hidden px-3 py-2.5 font-mono text-[11px] leading-relaxed whitespace-pre-wrap">
              {lines.map((line, i) => (
                <motion.span
                  key={i}
                  className="block min-h-[1lh]"
                  initial={reduce ? false : { opacity: 0, x: -4 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.045, duration: 0.18 }}
                >
                  <span className="text-muted/60 mr-3 inline-block w-3 text-right select-none">
                    {i + 1}
                  </span>
                  <span className={line.startsWith('#') ? 'text-accent' : ''}>{line}</span>
                </motion.span>
              ))}
              <span className="from-surface absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t to-transparent" />
            </pre>
          </motion.div>
        )}
      </AnimatePresence>
    </span>
  )
}
