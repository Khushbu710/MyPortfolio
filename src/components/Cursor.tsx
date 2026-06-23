import { useEffect, useRef } from 'react'
import styles from './Cursor.module.css'

const lerp = (a: number, b: number, t: number) => a + (b - a) * t

function shouldDisable(): boolean {
  if (typeof window === 'undefined') return true
  return (
    window.matchMedia('(pointer: coarse)').matches ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

function isInteractive(el: Element | null): boolean {
  if (!el) return false
  const node = el.closest('a, button, [role="option"]')
  return node !== null
}

export default function Cursor() {
  const cursorRef  = useRef<HTMLDivElement>(null)
  const dotRef     = useRef<HTMLDivElement>(null)
  const pos        = useRef({ x: -80, y: -80 })
  const target     = useRef({ x: -80, y: -80 })
  const rafRef     = useRef<number>(0)
  const disabled   = useRef(shouldDisable())

  useEffect(() => {
    if (disabled.current) return

    const cursor = cursorRef.current
    const dot    = dotRef.current
    if (!cursor || !dot) return

    const onMove = (e: MouseEvent) => {
      target.current = { x: e.clientX, y: e.clientY }

      const hovered = document.elementFromPoint(e.clientX, e.clientY)
      if (isInteractive(hovered)) {
        dot.style.opacity = '1'
        dot.style.transform = 'translate(-50%, -50%) scale(1)'
      } else {
        dot.style.opacity = '0'
        dot.style.transform = 'translate(-50%, -50%) scale(0.8)'
      }
    }

    const onLeave = () => { cursor.style.opacity = '0' }
    const onEnter = () => { cursor.style.opacity = '1' }

    document.addEventListener('mousemove', onMove)
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseenter', onEnter)

    const LERP = 0.14

    const tick = () => {
      pos.current.x = lerp(pos.current.x, target.current.x, LERP)
      pos.current.y = lerp(pos.current.y, target.current.y, LERP)
      cursor.style.transform =
        `translate(calc(${pos.current.x}px - 50%), calc(${pos.current.y}px - 50%))`
      rafRef.current = requestAnimationFrame(tick)
    }

    rafRef.current = requestAnimationFrame(tick)

    return () => {
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseenter', onEnter)
      cancelAnimationFrame(rafRef.current)
    }
  }, [])

  if (disabled.current) return null

  return (
    <div ref={cursorRef} className={styles.cursor} aria-hidden="true">
      {/* Dotted ring — always visible, never changes */}
      <svg className={styles.ring} viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
        <circle
          cx="10" cy="10" r="8"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray="1.5 3.53"
        />
      </svg>

      {/* Center dot — appears on interactive hover only */}
      <div ref={dotRef} className={styles.dot} />
    </div>
  )
}