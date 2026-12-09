'use client'

import Link from 'next/link'
import { useRef, type ComponentType, type ReactNode } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { Reveal } from '@/components/motion/primitives'
import GridBackdrop from '@/components/iso/GridBackdrop'
import SystemMap from '@/components/iso/SystemMap'
import { AIScene, DesignScene, IoTScene, MechanicalScene, SoftwareScene, WiringScene } from '@/components/iso/scenes'
import { SERVICES, type ServiceId } from '@/data/company'

const SCENES: Record<ServiceId, ComponentType> = {
  wiring: WiringScene,
  design: DesignScene,
  ai: AIScene,
  iot: IoTScene,
  software: SoftwareScene,
  mechanical: MechanicalScene,
}

/** Panel for a scene; the drawing leans slightly away from the cursor. */
function Stage({ children }: { children: ReactNode }) {
  const inner = useRef<HTMLDivElement>(null)
  return (
    <div
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse' || !inner.current) return
        const r = e.currentTarget.getBoundingClientRect()
        const x = (e.clientX - r.left) / r.width - 0.5
        const y = (e.clientY - r.top) / r.height - 0.5
        inner.current.style.transform = `translate3d(${x * -14}px, ${y * -10}px, 0)`
      }}
      onPointerLeave={() => {
        if (inner.current) inner.current.style.transform = ''
      }}
      className="panel relative overflow-hidden bg-gradient-to-br from-white to-volt-50/60 shadow-[0_30px_60px_-40px_rgba(23,70,156,0.45)]"
    >
      <div className="iso-grid-faint absolute inset-0" aria-hidden="true" />
      <div ref={inner} className="relative aspect-[4/3] p-4 transition-transform duration-500 ease-out sm:p-8">
        {children}
      </div>
    </div>
  )
}

/** Node on the current line; it lights up when its service reaches the middle of the screen. */
function Node() {
  return (
    <motion.span
      aria-hidden="true"
      className="absolute left-1/2 top-1/2 z-10 hidden h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 lg:block"
      initial={{ backgroundColor: '#ffffff', borderColor: 'rgba(12,23,41,0.2)', boxShadow: '0 0 0 0 rgba(229,168,0,0)' }}
      whileInView={{ backgroundColor: '#e5a800', borderColor: '#e5a800', boxShadow: '0 0 0 6px rgba(229,168,0,0.18), 0 0 24px 4px rgba(229,168,0,0.5)' }}
      viewport={{ once: true, margin: '0px 0px -50% 0px' }}
      transition={{ duration: 0.4 }}
    />
  )
}

/** "What we do": the heading and the interactive map of all six services. */
export function ServicesOverview() {
  return (
    <section id="services" className="relative scroll-mt-16 overflow-hidden py-20 sm:py-28">
      <GridBackdrop faint spotlight={false} />
      <div className="shell relative">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow">What we do</p>
            <h2 className="h-section mt-4">
              Six disciplines.
              <br />
              <span className="text-volt-600">One engineering team.</span>
            </h2>
            <p className="lead mt-5">
              Power, software and intelligence work best when they are designed together. Every project draws on the same team, so the wiring,
              the code and the hardware fit.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7">
            <SystemMap />
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/** One block per service, joined by the "current" line. */
export default function ServiceModules() {
  const list = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: list, offset: ['start 50%', 'end 50%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })
  const head = useTransform(progress, (v) => `${v * 100}%`)
  // the glowing head fades in after the start and out before the end of the line
  const headOpacity = useTransform(progress, [0, 0.02, 0.96, 1], [0, 1, 1, 0])

  return (
    <section aria-label="Our services" className="relative overflow-hidden py-20 sm:py-28">
      <GridBackdrop faint spotlight={false} />
      <div className="shell relative">
        <div ref={list} className="relative space-y-20 sm:space-y-28">
          {/* the current: a line that fills as you scroll, with a glowing head */}
          <div aria-hidden="true" className="absolute bottom-0 left-1/2 top-0 hidden w-px -translate-x-1/2 bg-ink/10 lg:block" />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: progress }}
            className="absolute bottom-0 left-1/2 top-0 hidden w-[2px] origin-top -translate-x-1/2 bg-gradient-to-b from-volt via-gold to-volt lg:block"
          />
          <motion.div
            aria-hidden="true"
            style={{ top: head, opacity: headOpacity }}
            className="absolute left-1/2 hidden h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_0_4px_rgba(229,168,0,0.35),0_0_30px_8px_rgba(229,168,0,0.55)] lg:block"
          />

          {SERVICES.map((s, i) => {
            const Scene = SCENES[s.id]
            const flip = i % 2 === 1
            return (
              <article key={s.id} id={s.id} className="relative grid scroll-mt-24 items-center gap-8 lg:grid-cols-2 lg:gap-24">
                <Node />
                <Reveal className={flip ? 'lg:order-2' : ''}>
                  <Stage>
                    <Scene />
                  </Stage>
                </Reveal>

                <Reveal delay={0.1} className={flip ? 'lg:order-1' : ''}>
                  <h3 className="font-display text-[1.9rem] font-medium leading-tight tracking-[-0.025em] text-ink sm:text-4xl">{s.name}</h3>
                  <p className="lead mt-4">{s.summary}</p>

                  <ul className="mt-6 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                    {s.points.map((p) => (
                      <li key={p} className="flex items-start gap-2.5 text-[15px] text-ink/80">
                        <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 rotate-45 bg-volt" />
                        {p}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-ink/10 pt-5">
                    <dl className="flex gap-8">
                      {s.specs.map((sp) => (
                        <div key={sp.k}>
                          <dt className="meta">{sp.k}</dt>
                          <dd className="mt-0.5 font-display text-lg font-medium text-ink">{sp.v}</dd>
                        </div>
                      ))}
                    </dl>
                    <Link href={`/contact?service=${s.id}`} className="ml-auto text-[15px] font-medium text-volt-600 transition-colors hover:text-volt-700">
                      Discuss a project →
                    </Link>
                  </div>
                </Reveal>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
