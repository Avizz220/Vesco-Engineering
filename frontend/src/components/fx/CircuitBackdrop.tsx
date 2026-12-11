'use client'

import { useEffect, useMemo, useRef, useState } from 'react'

/**
 * Dark background of circuit traces with gold and cyan light pulses running
 * along them, in the style of the VES film. A soft blue glow follows the
 * cursor. Animations pause while the backdrop is off screen.
 * Place inside a `relative overflow-hidden` parent.
 */

/** Traces fade out behind the text column on the left and at the bottom edge. */
const MASK = 'linear-gradient(90deg, rgba(0,0,0,0.06) 0%, rgba(0,0,0,0.06) 40%, #000 64%), linear-gradient(180deg, #000 70%, transparent 100%)'

const W = 1440
const H = 900

/** Small deterministic random generator so the server and browser draw the same traces. */
function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }
}

interface Trace {
  d: string
  pads: [number, number][]
  color: string
  dur: number
  delay: number
}

function makeTraces(count: number, seed: number): Trace[] {
  const r = rng(seed)
  const out: Trace[] = []
  for (let i = 0; i < count; i++) {
    let x = -40
    let y = 40 + r() * (H - 80)
    const pts: [number, number][] = [[x, y]]
    const pads: [number, number][] = []
    // run right in straight segments joined by 45° bends, like PCB routing
    while (x < W + 40) {
      x += 120 + r() * 260
      pts.push([x, y])
      if (x < W) pads.push([x, y])
      const dy = (r() < 0.5 ? -1 : 1) * (30 + r() * 90)
      const ny = Math.min(H - 20, Math.max(20, y + dy))
      const step = Math.abs(ny - y)
      x += step
      y = ny
      pts.push([x, y])
    }
    out.push({
      d: pts.map(([a, b], k) => `${k ? 'L' : 'M'}${a.toFixed(0)} ${b.toFixed(0)}`).join(' '),
      pads,
      color: i % 3 === 0 ? '#3fe0d0' : i % 3 === 1 ? '#e5a800' : '#4d91f7',
      dur: 5 + r() * 6,
      delay: -r() * 10,
    })
  }
  return out
}

/**
 * `film` matches the VES film (deep teal, cyan and gold light, no blue);
 * the default suits the navy sections.
 */
export default function CircuitBackdrop({ density = 14, seed = 7, film = false }: { density?: number; seed?: number; film?: boolean }) {
  const pad = film ? '#041a1c' : '#12233f'
  const traces = useMemo(() => makeTraces(density, seed), [density, seed])
  const ref = useRef<HTMLDivElement>(null)
  const glow = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(true)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting && !reduce))
    io.observe(el)

    const host = el.parentElement
    let raf = 0
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        if (!glow.current || !host) return
        const b = host.getBoundingClientRect()
        glow.current.style.opacity = '1'
        glow.current.style.transform = `translate3d(${e.clientX - b.left - 300}px, ${e.clientY - b.top - 300}px, 0)`
      })
    }
    const leave = () => {
      if (glow.current) glow.current.style.opacity = '0'
    }
    host?.addEventListener('pointermove', move)
    host?.addEventListener('pointerleave', leave)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
      host?.removeEventListener('pointermove', move)
      host?.removeEventListener('pointerleave', leave)
    }
  }, [])

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* depth glows */}
      <div
        className={`absolute inset-0 ${
          film
            ? 'bg-[radial-gradient(ellipse_80%_60%_at_70%_20%,#0a3a3a_0%,transparent_60%),radial-gradient(ellipse_70%_60%_at_10%_90%,#0a2a26_0%,transparent_60%)]'
            : 'bg-[radial-gradient(ellipse_80%_60%_at_70%_20%,#0f3a52_0%,transparent_60%),radial-gradient(ellipse_70%_60%_at_10%_90%,#13306b_0%,transparent_60%)]'
        }`}
      />
      <svg
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        data-active={active}
        style={{ maskImage: MASK, WebkitMaskImage: MASK, maskComposite: 'intersect', WebkitMaskComposite: 'source-in' }}
      >
        <g fill="none" strokeLinejoin="round" strokeLinecap="round">
          {traces.map((t, i) => (
            <path key={`b${i}`} d={t.d} stroke="#ffffff" strokeOpacity="0.07" strokeWidth="1.2" />
          ))}
          {traces.map((t, i) =>
            t.pads.map(([x, y], k) => <circle key={`p${i}-${k}`} cx={x} cy={y} r="2.6" fill={pad} stroke="#ffffff" strokeOpacity="0.16" />)
          )}
          {traces.map((t, i) => (
            <g key={`g${i}`} style={{ ['--dur' as string]: `${t.dur}s`, ['--delay' as string]: `${t.delay}s` }}>
              {/* soft halo + bright core = glowing streak, no SVG filter needed */}
              <path d={t.d} stroke={film && t.color === '#4d91f7' ? '#8ff0e6' : t.color} strokeOpacity="0.22" strokeWidth="7" strokeDasharray="140 1460" className="anim-trace" />
              <path d={t.d} stroke={film && t.color === '#4d91f7' ? '#8ff0e6' : t.color} strokeWidth="1.8" strokeDasharray="140 1460" className="anim-trace" />
            </g>
          ))}
        </g>
      </svg>
      <div
        ref={glow}
        className="absolute left-0 top-0 h-[600px] w-[600px] rounded-full opacity-0 transition-opacity duration-500"
        style={{ background: film ? 'radial-gradient(circle, rgba(63,224,208,0.14), transparent 65%)' : 'radial-gradient(circle, rgba(77,145,247,0.18), transparent 65%)' }}
      />
    </div>
  )
}
