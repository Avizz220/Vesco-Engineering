'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState, type ReactNode } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import CircuitBackdrop from '@/components/fx/CircuitBackdrop'
import ElecHubModal from './ElecHubModal'
import { ELECHUB } from '@/data/company'

const EASE = [0.22, 1, 0.36, 1] as const
const rise = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.9, delay, ease: EASE },
})

/** Screenshot in a minimal browser window frame. */
function Window({ children, url = true, className = '' }: { children: ReactNode; url?: boolean; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-xl bg-[#e9eaec] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)] ring-1 ring-white/15 ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-black/5 bg-white/80 px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
        <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
        <span className="h-2 w-2 rounded-full bg-[#28c840]" />
        {url && <span className="ml-3 truncate rounded-md bg-black/5 px-2 py-0.5 text-[10px] text-black/45">elechub-eta.vercel.app</span>}
      </div>
      {children}
    </div>
  )
}

/** Three real ELEC-HUB screens layered in depth; the stack tilts toward the cursor. */
function ScreenStack() {
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 120, damping: 18 })
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), { stiffness: 120, damping: 18 })

  return (
    <div
      className="relative mx-auto w-full max-w-[640px] [perspective:1600px]"
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return
        const r = e.currentTarget.getBoundingClientRect()
        mx.set((e.clientX - r.left) / r.width - 0.5)
        my.set((e.clientY - r.top) / r.height - 0.5)
      }}
      onPointerLeave={() => {
        mx.set(0)
        my.set(0)
      }}
    >
      <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }} className="relative py-10 pl-12 pr-16 sm:pl-20 sm:pr-24">
        {/* main dashboard */}
        <div style={{ transform: 'translateZ(0px)' }}>
          <Window>
            <Image src="/elechub/dashboard.webp" alt="ELEC-HUB dashboard with all tools" width={1096} height={1180} className="h-auto w-full" />
          </Window>
        </div>

        {/* floating tool cards */}
        <motion.div
          className="absolute bottom-0 left-0 w-[38%]"
          style={{ z: 90 }}
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Window url={false}>
            <Image src="/elechub/sld.webp" alt="SLD generator" width={628} height={726} className="h-auto w-full" />
          </Window>
        </motion.div>
        <motion.div
          className="absolute right-0 top-[16%] w-[33%]"
          style={{ z: 140 }}
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
        >
          <Window url={false}>
            <Image src="/elechub/estimate.webp" alt="Engineer's estimate" width={630} height={684} className="h-auto w-full" />
          </Window>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default function ElecHubHero() {
  const [demo, setDemo] = useState(false)

  return (
    <section id="elechub" className="relative scroll-mt-16 overflow-hidden bg-night text-white">
      <CircuitBackdrop />

      <div className="shell relative grid items-center gap-16 py-20 sm:py-28 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <motion.div {...rise(0)} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 py-1 pl-1.5 pr-3.5 text-sm backdrop-blur">
            <span className="whitespace-nowrap rounded-full bg-gold px-2.5 py-0.5 text-xs font-semibold text-ink">{ELECHUB.launch}</span>
            <span className="whitespace-nowrap text-white/75">
              <span className="hidden sm:inline">Public launch · </span>private preview now
            </span>
          </motion.div>

          <motion.h2 {...rise(0.08)} className="mt-7 font-display text-6xl font-semibold leading-[0.95] tracking-[-0.045em] sm:text-7xl lg:text-[5.5rem]">
            ELEC<span className="text-gold">-</span>HUB
          </motion.h2>
          <motion.p {...rise(0.14)} className="mt-5 max-w-xl font-display text-2xl font-medium leading-snug tracking-tight text-white sm:text-[1.85rem]">
            {ELECHUB.headline.split('in one workspace')[0]}
            <span className="bg-gradient-to-r from-volt-400 to-volt-300 bg-clip-text text-transparent">in one workspace.</span>
          </motion.p>
          <motion.p {...rise(0.2)} className="lead-dark mt-5 max-w-lg">
            {ELECHUB.summary}
          </motion.p>

          <motion.div {...rise(0.24)} className="mt-9 flex flex-wrap items-center gap-3">
            <a href={ELECHUB.url} target="_blank" rel="noopener noreferrer" className="btn-gold">
              Visit ELEC-HUB <span aria-hidden="true">↗</span>
            </a>
            <button type="button" onClick={() => setDemo(true)} className="btn-ghost">
              <span aria-hidden="true" className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-[8px] text-ink">
                ▶
              </span>
              Watch the demo
            </button>
            <Link href="/contact?service=elechub" className="btn px-3 text-white/75 hover:text-white">
              Request access →
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40, rotateX: 12 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1.2, delay: 0.25, ease: EASE }}
          className="lg:col-span-7"
        >
          <ScreenStack />
        </motion.div>
      </div>

      <ElecHubModal isOpen={demo} onClose={() => setDemo(false)} />
    </section>
  )
}
