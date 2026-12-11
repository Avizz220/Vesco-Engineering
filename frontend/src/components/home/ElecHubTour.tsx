'use client'

import Image from 'next/image'
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Reveal } from '@/components/motion/primitives'
import ComingSoonModal from './ComingSoonModal'
import { ELECHUB } from '@/data/company'

export default function ElecHubTour() {
  const [active, setActive] = useState(0)
  const [soon, setSoon] = useState(false)
  const item = ELECHUB.tour[active]

  return (
    <section className="relative overflow-hidden bg-night-700 py-20 text-white sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-volt-400/50 to-transparent"
      />
      <div className="shell relative">
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow-dark">Inside ELEC-HUB</p>
            <h2 className="mt-4 font-display text-3xl font-medium leading-[1.1] tracking-[-0.03em] sm:text-[2.6rem]">
              Every step of an installation,
              <br className="hidden sm:block" /> from the first price to the last site visit.
            </h2>
          </div>
          <p className="lead-dark lg:col-span-5">
            Built by our engineers for electricians, consultants and contractors. Pick a tool to see it.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* tool list */}
          <div role="tablist" aria-label="ELEC-HUB tools" className="flex gap-2 overflow-x-auto pb-2 lg:col-span-4 lg:flex-col lg:overflow-visible lg:pb-0">
            {ELECHUB.tour.map((t, i) => {
              const on = i === active
              return (
                <button
                  key={t.id}
                  role="tab"
                  aria-selected={on}
                  aria-controls="elechub-tour-panel"
                  onClick={() => setActive(i)}
                  className={`group relative shrink-0 rounded-xl border px-4 py-3 text-left transition-colors lg:px-5 lg:py-4 ${
                    on ? 'border-volt/60 bg-volt/15' : 'border-white/10 bg-white/[0.03] hover:border-white/25'
                  }`}
                >
                  <span className={`block whitespace-nowrap font-display text-[15px] font-medium lg:whitespace-normal ${on ? 'text-white' : 'text-white/70'}`}>
                    {t.title}
                  </span>
                  <AnimatePresence initial={false}>
                    {on && (
                      <motion.span
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="hidden overflow-hidden text-sm leading-relaxed text-white/60 lg:block"
                      >
                        <span className="block pt-2">{t.text}</span>
                      </motion.span>
                    )}
                  </AnimatePresence>
                  {on && <motion.span layoutId="tour-bar" className="absolute inset-y-3 left-0 hidden w-[3px] rounded-full bg-gold lg:block" />}
                </button>
              )
            })}
          </div>

          {/* screen */}
          <div id="elechub-tour-panel" role="tabpanel" className="lg:col-span-8">
            <p className="mb-4 text-sm leading-relaxed text-white/60 lg:hidden">{item.text}</p>
            <div className="relative overflow-hidden rounded-2xl bg-[#e9eaec] ring-1 ring-white/10">
              <div className="flex items-center gap-1.5 border-b border-black/5 bg-white/80 px-4 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                <span className="ml-3 rounded-md bg-black/5 px-2.5 py-0.5 text-xs text-black/45">elechub-eta.vercel.app</span>
              </div>
              <div className="relative aspect-[16/10]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, scale: 0.98, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98, y: -10 }}
                    transition={{ duration: 0.35 }}
                    className="absolute inset-0 flex items-center justify-center p-4 sm:p-8"
                  >
                    <Image
                      src={item.image}
                      alt={`ELEC-HUB: ${item.title}`}
                      width={item.width}
                      height={item.height}
                      sizes="(min-width: 1024px) 800px, 100vw"
                      className="max-h-full w-auto rounded-lg object-contain shadow-[0_20px_40px_-20px_rgba(12,23,41,0.4)]"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        <Reveal className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
          <p className="text-sm text-white/55">
            Also on the way from VES: <span className="font-medium text-white">Prime Tronics</span>
          </p>
          <button type="button" onClick={() => setSoon(true)} className="text-sm font-medium text-volt-400 transition-colors hover:text-white">
            Coming soon →
          </button>
        </Reveal>
      </div>
      <ComingSoonModal isOpen={soon} onClose={() => setSoon(false)} serviceName="Prime Tronics" />
    </section>
  )
}
