import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

type Tip = { label: string; side: 'above' | 'below' | 'right'; left: number; top: number }

export function Sidebar({ children, ...props }: React.HTMLAttributes<HTMLElement>) {
  const [tip, setTip] = useState<Tip | null>(null)
  const timer = useRef<number | undefined>(undefined)
  const bubble = useRef<HTMLDivElement>(null)

  function dismiss() {
    window.clearTimeout(timer.current)
    setTip(null)
  }

  function show(anchor: HTMLElement | null, delay: number) {
    const label = anchor?.dataset.tooltip
    if (!anchor || !label) return

    dismiss()
    const collapsed = anchor.closest('.collapsed') && window.matchMedia('(min-width: 761px)').matches
    if (!collapsed && anchor.hasAttribute('data-compact-only')) return
    const reveal = () => {
      const rect = anchor.getBoundingClientRect()
      if (collapsed || anchor.classList.contains('sidebar-toggle')) {
        setTip({ label, side: 'right', left: rect.right, top: rect.top + rect.height / 2 })
      } else {
        const above = rect.top >= 40
        setTip({ label, side: above ? 'above' : 'below', left: rect.left + rect.width / 2, top: above ? rect.top : rect.bottom })
      }
    }
    if (delay) timer.current = window.setTimeout(reveal, delay)
    else reveal()
  }

  useEffect(() => {
    // Escape also works when the pointer is in the sidebar but focus is elsewhere.
    const escape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      if (bubble.current) event.stopPropagation()
      dismiss()
    }
    document.addEventListener('keydown', escape, true)
    window.addEventListener('resize', dismiss)
    return () => {
      window.clearTimeout(timer.current)
      document.removeEventListener('keydown', escape, true)
      window.removeEventListener('resize', dismiss)
    }
  }, [])

  const handlers: React.HTMLAttributes<HTMLElement> = {
    onPointerOver(event) {
      if (event.pointerType !== 'mouse') return
      const target = event.target as Element
      const anchor = target.closest<HTMLElement>('[data-tooltip]')
      if (!anchor || (event.relatedTarget instanceof Node && anchor.contains(event.relatedTarget))) return
      show(anchor, 350)
    },
    onPointerOut(event) {
      const anchor = (event.target as Element).closest('[data-tooltip]')
      const next = event.relatedTarget
      if (next instanceof Node && (anchor?.contains(next) || bubble.current?.contains(next))) return
      if (anchor || bubble.current?.contains(event.target as Node)) dismiss()
    },
    onFocus(event) {
      if (event.target.matches(':focus-visible')) show(event.target.closest('[data-tooltip]'), 0)
    },
    onClick(event) {
      if ((event.target as Element).closest('.sidebar-toggle')) dismiss()
    },
    onBlur: dismiss,
    onPointerDown: dismiss,
    onScroll(event) {
      const focused = event.currentTarget.querySelector<HTMLElement>(':focus-visible')
      if (focused && tip) show(focused.closest('[data-tooltip]'), 0)
      else dismiss()
    },
  }

  // The controls already have accessible names. Render their visual labels
  // outside the scrolling rail so the collapsed layout cannot clip them.
  const tooltip = tip && createPortal(
    <div ref={bubble} className="sidebar-tooltip" data-side={tip.side} aria-hidden="true"
      style={{ left: tip.left, top: tip.top }}>
      <span>{tip.label}</span>
    </div>,
    document.body
  )
  return <aside {...props} {...handlers}>{children}{tooltip}</aside>
}
