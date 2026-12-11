'use client'

import { useEffect, useRef } from 'react'

/**
 * Animated isometric grid for a section background: the grid drifts slowly
 * and a soft gold spotlight follows the cursor. Fades out at the edges.
 * Place inside a `relative` parent.
 */
export default function GridBackdrop({ spotlight = true, faint = false }: { spotlight?: boolean; faint?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!spotlight) return
    const el = ref.current
    const host = el?.parentElement
    if (!el || !host) return
    let raf = 0
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const r = host.getBoundingClientRect()
        el.style.setProperty('--mx', `${e.clientX - r.left}px`)
        el.style.setProperty('--my', `${e.clientY - r.top}px`)
        el.style.setProperty('--spot', '1')
      })
    }
    const onLeave = () => el.style.setProperty('--spot', '0')
    host.addEventListener('pointermove', onMove)
    host.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(raf)
      host.removeEventListener('pointermove', onMove)
      host.removeEventListener('pointerleave', onLeave)
    }
  }, [spotlight])

  const fade = 'radial-gradient(ellipse 80% 70% at 50% 45%, #000 40%, transparent 100%)'

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{ WebkitMaskImage: fade, maskImage: fade, ['--spot' as string]: '0' }}
    >
      {/* extra 88px on the left so the drifting layer never shows an edge */}
      <div className={`anim-grid-drift absolute -left-[88px] bottom-0 right-0 top-0 ${faint ? 'iso-grid-faint' : 'iso-grid'}`} />
      {spotlight && (
        <div
          className="absolute inset-0 transition-opacity duration-500"
          style={{
            opacity: 'var(--spot)',
            background: 'radial-gradient(260px circle at var(--mx, 50%) var(--my, 50%), rgb(229 168 0 / 0.14), transparent 70%)',
          }}
        />
      )}
    </div>
  )
}
