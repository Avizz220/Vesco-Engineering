'use client'

import { useEffect, useState } from 'react'
import { SERVICES, type ServiceId } from '@/data/company'
import { BLUE, GOLD, INK, IsoBox, IsoLabel, IsoPlate, IsoScene, Packet, iso, isoCircle, path } from './iso'

/**
 * Hero drawing: the VES core connected to the six service modules.
 * Current flows out along every connector. Hovering (or focusing) a module
 * highlights it; clicking scrolls to that service. When nobody is
 * interacting, the highlight steps round the modules by itself.
 */

// World positions (module centres), arranged as a hexagon on screen, clockwise from the top.
const NODES: Record<ServiceId, [number, number]> = {
  wiring: [-130, -130],
  design: [0, -160],
  ai: [160, 0],
  iot: [130, 130],
  software: [0, 160],
  mechanical: [-160, 0],
}

const S = 40 // module footprint
const H = 30 // module height

/**
 * Connector routes on the floor. Most run straight out of the core; Electrical
 * Wiring is fed from Electrical Design (design comes before wiring), and
 * Embedded Systems & IoT has its own diagonal run so it shares no line.
 */
const ROUTES: Record<ServiceId, [number, number][]> = {
  design: [[0, 0], [0, -160]],
  wiring: [[0, -145], [-130, -145]],
  ai: [[0, 0], [160, 0]],
  iot: [[0, 0], [130, 130]],
  software: [[0, 0], [0, 160]],
  mechanical: [[0, 0], [-160, 0]],
}

function route(id: ServiceId) {
  return path(ROUTES[id].map(([x, y]) => [x, y, 0] as [number, number, number]))
}

export default function SystemMap() {
  const [hover, setHover] = useState<ServiceId | null>(null)
  const [auto, setAuto] = useState(0)

  // Idle tour: step the highlight round the modules while nobody is hovering
  useEffect(() => {
    if (hover) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setAuto((i) => (i + 1) % SERVICES.length), 2600)
    return () => clearInterval(t)
  }, [hover])

  const current = hover ?? SERVICES[auto].id
  const service = SERVICES.find((s) => s.id === current)!

  const open = (id: ServiceId) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  // painter's order: far modules first
  const order = [...SERVICES].sort((a, b) => NODES[a.id][0] + NODES[a.id][1] - (NODES[b.id][0] + NODES[b.id][1]))

  return (
    <div className="relative">
      <IsoScene viewBox="-230 -218 460 405" className="h-auto w-full" title="VES system map: the six services connected to the VES core" role="group">
        {(id) => (
          <>
            <path d={isoCircle(0, 0, 0, 188, 64)} fill="none" stroke={INK} strokeOpacity="0.18" strokeDasharray="4 4" />
            <path d={isoCircle(0, 0, 0, 95)} fill="none" stroke={INK} strokeOpacity="0.15" strokeDasharray="2 5" />

            {/* connectors */}
            {SERVICES.map((s, i) => {
              const d = route(s.id)
              const on = s.id === current
              return (
                <g key={s.id} fill="none" strokeLinejoin="round">
                  <path d={d} stroke={on ? BLUE : INK} strokeOpacity={on ? 1 : 0.3} strokeWidth={on ? 1.6 : 1} strokeDasharray="4 5" />
                  {on && <path d={d} stroke={BLUE} strokeWidth="2.6" className="anim-flow" />}
                  <Packet d={d} dur={2.8} delay={i * 0.45} size={on ? 3.6 : 2.6} />
                </g>
              )
            })}

            {/* core */}
            <IsoBox id={id} x={-36} y={-36} w={72} d={72} h={52} tone="gold" glowTop />
            <IsoBox id={id} x={-18} y={-18} z={52} w={36} d={36} h={14} tone="gold" glowTop />
            {[0, 1.2].map((delay) => (
              <path key={delay} d={isoCircle(0, 0, 66, 30)} fill="none" stroke={GOLD} strokeWidth="1.2" className="anim-ring" style={{ animationDelay: `${delay}s` }} />
            ))}
            <IsoLabel at={[36, -36, 26]} dx={10} dy={4} accent size={12}>
              VES
            </IsoLabel>

            {/* modules */}
            {order.map((s) => {
              const [cx, cy] = NODES[s.id]
              const on = s.id === current
              const [lx, ly] = iso(cx, cy, H)
              // the IoT run comes straight down into its box, so its name sits below instead
              const below = s.id === 'iot'
              return (
                <g
                  key={s.id}
                  role="link"
                  tabIndex={0}
                  aria-label={`${s.name}: go to section`}
                  className="cursor-pointer outline-none"
                  onMouseEnter={() => setHover(s.id)}
                  onMouseLeave={() => setHover(null)}
                  onFocus={() => setHover(s.id)}
                  onBlur={() => setHover(null)}
                  onClick={() => open(s.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      open(s.id)
                    }
                  }}
                >
                  {/* footprint so the whole area is hoverable */}
                  <IsoPlate x={cx - S / 2 - 6} y={cy - S / 2 - 6} w={S + 12} d={S + 12} stroke={on ? BLUE : INK} opacity={on ? 0.9 : 0.25} fill="rgba(255,255,255,0.01)" />
                  <g style={{ transform: `translateY(${on ? -10 : 0}px)`, transition: 'transform 400ms cubic-bezier(.22,1,.36,1)' }}>
                    <IsoBox id={id} x={cx - S / 2} y={cy - S / 2} w={S} d={S} h={H} tone={on ? 'blue' : 'ink'} glowTop={on} />
                    <text
                      x={lx}
                      y={below ? ly + 82 : ly - 32}
                      textAnchor="middle"
                      fontFamily="var(--font-display), ui-sans-serif, sans-serif"
                      fontSize="12"
                      fontWeight="500"
                      fill={on ? BLUE : INK}
                      fillOpacity={on ? 1 : 0.75}
                    >
                      {s.name}
                    </text>
                  </g>
                </g>
              )
            })}
          </>
        )}
      </IsoScene>

      {/* readout for the highlighted module */}
      <div className="panel mx-auto mt-3 flex max-w-lg items-center justify-between gap-4 px-5 py-3.5 shadow-[0_20px_40px_-28px_rgba(12,23,41,0.5)]" aria-live="polite">
        <p className="min-w-0 truncate font-display text-base font-medium text-ink">{service.name}</p>
        <div className="flex shrink-0 gap-5 text-right">
          {service.specs.map((sp) => (
            <div key={sp.k}>
              <p className="meta">{sp.k}</p>
              <p className="text-sm font-medium text-volt-600">{sp.v}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
