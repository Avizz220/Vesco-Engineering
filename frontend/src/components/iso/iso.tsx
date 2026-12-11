'use client'

/**
 * Tiny isometric drawing kit for the line-art scenes.
 *
 * World coordinates (x, y, z) are projected to the screen with a standard
 * 30° isometric projection: x runs down-right, y runs down-left, z is up.
 * Faces with larger x + y are nearer the viewer, so a box shows its top,
 * its +x face (right) and its +y face (left).
 */

import { useEffect, useId, useRef, useState, type ReactNode, type SVGProps } from 'react'

const COS30 = Math.cos(Math.PI / 6)

export type P3 = [number, number, number?]

/** Project a world point to [screenX, screenY]. */
export function iso(x: number, y: number, z = 0): [number, number] {
  return [(x - y) * COS30, (x + y) * 0.5 - z]
}

/** "x,y x,y …" points string for <polygon>/<polyline>. */
export function pts(points: P3[]): string {
  return points
    .map(([x, y, z]) => iso(x, y, z ?? 0))
    .map(([a, b]) => `${a.toFixed(2)},${b.toFixed(2)}`)
    .join(' ')
}

/** SVG path "d" through world points (open unless `close`). */
export function path(points: P3[], close = false): string {
  const d = points
    .map(([x, y, z], i) => {
      const [a, b] = iso(x, y, z ?? 0)
      return `${i === 0 ? 'M' : 'L'}${a.toFixed(2)} ${b.toFixed(2)}`
    })
    .join(' ')
  return close ? `${d} Z` : d
}

export const INK = '#0c1729'
export const GOLD = '#d99b00'
export const GOLD_FILL = '#e5a800'
export const BLUE = '#1c5fd0'
export const BLUE_TINT = '#e6efff'
export const GOLD_TINT = '#fdf3d6'

export type Tone = 'ink' | 'gold' | 'blue'
const TONE: Record<Tone, string> = { ink: INK, gold: GOLD, blue: BLUE }

/** Shared <defs>: diagonal hatching patterns. Pass the id prefix from useIsoIds. */
export function IsoDefs({ id }: { id: string }) {
  return (
    <defs>
      <pattern id={`${id}-hatch`} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <line x1="0" y1="0" x2="0" y2="6" stroke={INK} strokeOpacity="0.55" strokeWidth="0.8" />
      </pattern>
      <pattern id={`${id}-hatch-gold`} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <line x1="0" y1="0" x2="0" y2="6" stroke={GOLD} strokeOpacity="0.8" strokeWidth="0.8" />
      </pattern>
      <pattern id={`${id}-hatch-blue`} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <line x1="0" y1="0" x2="0" y2="6" stroke={BLUE} strokeOpacity="0.75" strokeWidth="0.8" />
      </pattern>
    </defs>
  )
}

/** Stable, SVG-safe id prefix for one scene. */
export function useIsoIds() {
  return 'iso' + useId().replace(/[^a-zA-Z0-9]/g, '')
}

export interface BoxProps {
  x: number
  y: number
  z?: number
  w: number
  d: number
  h: number
  id: string
  /** Line and hatching colour */
  tone?: Tone
  /** Tint the top face in the tone's colour */
  glowTop?: boolean
  strokeWidth?: number
  className?: string
  children?: ReactNode
}

/** An isometric box: white top, hatched left face, plain right face. */
export function IsoBox({ x, y, z = 0, w, d, h, id, tone = 'ink', glowTop = false, strokeWidth = 1.2, className, children }: BoxProps) {
  const stroke = TONE[tone]
  const hatch = tone === 'ink' ? 'hatch' : `hatch-${tone}`
  const tint = tone === 'blue' ? BLUE_TINT : GOLD_TINT
  const top = pts([
    [x, y, z + h],
    [x + w, y, z + h],
    [x + w, y + d, z + h],
    [x, y + d, z + h],
  ])
  const right = pts([
    [x + w, y, z],
    [x + w, y + d, z],
    [x + w, y + d, z + h],
    [x + w, y, z + h],
  ])
  const left = pts([
    [x, y + d, z],
    [x + w, y + d, z],
    [x + w, y + d, z + h],
    [x, y + d, z + h],
  ])
  return (
    <g className={className} strokeLinejoin="round">
      <polygon points={left} fill={`url(#${id}-${hatch})`} stroke={stroke} strokeWidth={strokeWidth} />
      <polygon points={left} fill="#fff" fillOpacity="0.35" stroke="none" />
      <polygon points={right} fill="#fafafb" stroke={stroke} strokeWidth={strokeWidth} />
      <polygon points={top} fill={glowTop ? tint : '#fff'} stroke={stroke} strokeWidth={strokeWidth} />
      {children}
    </g>
  )
}

/** Flat rectangle lying on the plane z (e.g. a floor plate or a drawing sheet). */
export function IsoPlate({
  x,
  y,
  z = 0,
  w,
  d,
  dashed = false,
  stroke = INK,
  fill = 'none',
  opacity = 1,
  strokeWidth = 1,
}: {
  x: number
  y: number
  z?: number
  w: number
  d: number
  dashed?: boolean
  stroke?: string
  fill?: string
  opacity?: number
  strokeWidth?: number
}) {
  return (
    <polygon
      points={pts([
        [x, y, z],
        [x + w, y, z],
        [x + w, y + d, z],
        [x, y + d, z],
      ])}
      fill={fill}
      stroke={stroke}
      strokeOpacity={opacity}
      strokeWidth={strokeWidth}
      strokeDasharray={dashed ? '4 4' : undefined}
    />
  )
}

/** Small monospace label placed at a world point. */
export function IsoLabel({
  at,
  children,
  dx = 0,
  dy = 0,
  accent = false,
  size = 11,
  anchor = 'start',
}: {
  at: P3
  children: ReactNode
  dx?: number
  dy?: number
  accent?: boolean | 'blue'
  size?: number
  anchor?: 'start' | 'middle' | 'end'
}) {
  const [x, y] = iso(at[0], at[1], at[2] ?? 0)
  return (
    <text
      x={x + dx}
      y={y + dy}
      fontFamily="var(--font-display), ui-sans-serif, sans-serif"
      fontSize={size}
      fontWeight={500}
      fill={accent === 'blue' ? BLUE : accent ? GOLD : INK}
      fillOpacity={accent ? 1 : 0.62}
      textAnchor={anchor}
    >
      {children}
    </text>
  )
}

/**
 * SVG wrapper for a scene. Pauses its CSS and SMIL animations while it is off
 * screen (or when the visitor prefers reduced motion), and exposes `active`.
 */
export function IsoScene({
  viewBox,
  children,
  className,
  title,
  ...rest
}: { viewBox: string; children: (ids: string, active: boolean) => ReactNode; title: string } & Omit<
  SVGProps<SVGSVGElement>,
  'children'
>) {
  const ref = useRef<SVGSVGElement>(null)
  const id = useIsoIds()
  const [active, setActive] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const io = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting && !reduce), { threshold: 0.05 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (active) el.unpauseAnimations()
    else el.pauseAnimations()
  }, [active])

  return (
    <svg ref={ref} viewBox={viewBox} className={className} role="img" aria-label={title} data-active={active} {...rest}>
      <IsoDefs id={id} />
      {children(id, active)}
    </svg>
  )
}

/** Circle lying flat on the plane z, as an SVG path. */
export function isoCircle(cx: number, cy: number, z: number, r: number, n = 28) {
  const p: P3[] = []
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2
    p.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r, z])
  }
  return path(p, true)
}

/** A wire: thin static line plus gold "current" dashes flowing along it. */
export function Wire({ points, delay = 0, width = 1.4, color = GOLD }: { points: P3[]; delay?: number; width?: number; color?: string }) {
  const d = path(points)
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={INK} strokeOpacity="0.35" strokeWidth={width} />
      <path d={d} stroke={color} strokeWidth={width + 0.8} className="anim-flow" style={{ animationDelay: `${delay}s` }} />
    </g>
  )
}

/** Small gold packet that travels along a path forever (SMIL, paused off screen). */
export function Packet({ d, dur = 2.4, delay = 0, size = 3.2, color = GOLD_FILL }: { d: string; dur?: number; delay?: number; size?: number; color?: string }) {
  return (
    <rect x={-size} y={-size / 2} width={size * 2} height={size} fill={color}>
      {/* negative begin = start part-way through, so the packet never waits at the origin */}
      <animateMotion dur={`${dur}s`} begin={`-${delay}s`} repeatCount="indefinite" path={d} rotate="auto" />
    </rect>
  )
}
