'use client'

import { motion } from 'framer-motion'
import { Reveal } from '@/components/motion/primitives'
import { BadgeCheck, PencilRuler, Search, Wrench } from 'lucide-react'
import { PROCESS } from '@/data/company'

const STEP_ICONS = [Search, PencilRuler, Wrench, BadgeCheck]

export default function About() {
  return (
    <section id="about" className="relative scroll-mt-16 border-t border-ink/10 py-20 sm:py-28">
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow">About VES</p>
            <h2 className="h-section mt-4">
              Vincere, <span className="text-volt-600">to conquer.</span>
            </h2>
            <p className="lead mt-6">
              VES is a team of engineers about one thing: engineering the future. We take on the practical work, wiring homes and factories,
              alongside the new, building software, connected devices and AI, and we hold both to the same standard.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
            <div className="relative overflow-hidden rounded-2xl bg-night p-7 text-white sm:p-9">
              <div aria-hidden="true" className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-volt/30 blur-3xl" />
              <p className="eyebrow-dark relative">Our mission</p>
              <p className="relative mt-5 font-display text-2xl font-medium leading-snug tracking-[-0.02em] text-white sm:text-[1.7rem]">
                To deliver efficient, reliable and innovative engineering solutions and services through technology-driven approaches.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-20">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">How we work</p>
              <h3 className="mt-3 font-display text-2xl font-medium tracking-tight text-ink sm:text-3xl">From the first visit to the hand over.</h3>
            </div>
          </Reveal>

          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {PROCESS.map((p, i) => {
              const Icon = STEP_ICONS[i]
              return (
                <motion.li
                  key={p.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.8, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="group relative"
                >
                  <div className="relative h-full overflow-hidden rounded-2xl border border-ink/10 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-volt/40 hover:shadow-[0_30px_60px_-35px_rgba(23,70,156,0.55)]">
                    {/* blue bar that fills across the top on hover */}
                    <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-volt transition-transform duration-500 group-hover:scale-x-100" />
                    <span aria-hidden="true" className="absolute -bottom-5 right-4 font-display text-[6rem] font-semibold leading-none text-ink/[0.05]">
                      {i + 1}
                    </span>
                    <span className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-volt-50 text-volt-600 transition-colors duration-300 group-hover:bg-volt group-hover:text-white">
                      <Icon className="h-6 w-6" strokeWidth={1.75} />
                    </span>
                    <h4 className="relative mt-6 font-display text-xl font-medium tracking-tight text-ink">{p.title}</h4>
                    <p className="relative mt-2 text-[15px] leading-relaxed text-ink/60">{p.text}</p>
                  </div>
                  {/* arrow to the next step (desktop) */}
                  {i < PROCESS.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="absolute -right-[14px] top-1/2 z-10 hidden h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full border border-ink/10 bg-canvas text-xs text-volt-600 lg:flex"
                    >
                      →
                    </span>
                  )}
                </motion.li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
