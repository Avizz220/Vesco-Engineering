'use client'

import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Volume2, VolumeX } from 'lucide-react'
import CircuitBackdrop from '@/components/fx/CircuitBackdrop'
import { Reveal } from '@/components/motion/primitives'
import { FILM } from '@/data/company'

/**
 * The VES film. A silent loop plays behind the headline; it only starts
 * downloading when the section comes near the screen (the file is large),
 * and pauses when it leaves. The speaker icon turns its sound on and off;
 * "Play the film" opens it full size.
 */
export default function Film() {
  const section = useRef<HTMLElement>(null)
  const bg = useRef<HTMLVideoElement>(null)
  const [load, setLoad] = useState(false)
  const [open, setOpen] = useState(false)
  const [sound, setSound] = useState(false)

  useEffect(() => {
    const el = section.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    // start fetching shortly before the section scrolls into view
    const near = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !reduce) {
          setLoad(true)
          near.disconnect()
        }
      },
      { rootMargin: '200px 0px' }
    )
    const visible = new IntersectionObserver(([e]) => {
      const v = bg.current
      if (!v) return
      if (e.isIntersecting && !reduce) v.play().catch(() => {})
      else v.pause()
    })
    near.observe(el)
    visible.observe(el)
    return () => {
      near.disconnect()
      visible.disconnect()
    }
  }, [])

  // pause the loop (and silence it) while the full film is open
  useEffect(() => {
    if (open) {
      bg.current?.pause()
      setSound(false)
    } else if (load) bg.current?.play().catch(() => {})
  }, [open, load])

  // React does not keep the `muted` attribute in sync, so set it directly
  useEffect(() => {
    const v = bg.current
    if (!v) return
    v.muted = !sound
    if (sound) {
      v.currentTime = 0 // with sound, start from the beginning
      v.play().catch(() => {})
    }
  }, [sound])

  return (
    <section ref={section} id="top" className="relative -mt-16 overflow-hidden bg-film pt-16 text-white">
      {/* colours taken from the film itself: deep teal, cyan light, a little gold */}
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_60%_70%_at_75%_50%,rgba(12,78,78,0.75)_0%,transparent_70%),radial-gradient(ellipse_40%_50%_at_10%_95%,rgba(230,170,40,0.08)_0%,transparent_70%),radial-gradient(ellipse_50%_40%_at_20%_0%,rgba(63,224,208,0.08)_0%,transparent_70%)]" />
      <CircuitBackdrop film />

      <div className="shell relative grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-12 lg:gap-16 lg:py-28">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow-dark">Electrical · Embedded · Software · AI</p>
          <h1 className="mt-5 font-display text-5xl font-semibold leading-[1] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
            Engineering
            <br />
            the future.
          </h1>
          <p className="lead-dark mt-6 max-w-md">
            We are a team of engineers who design, build and wire what comes next: from homes and factories to software, connected devices and
            AI.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button type="button" onClick={() => setOpen(true)} className="btn-gold">
              <span aria-hidden="true">▶</span> Play the film
            </button>
            <a href="#services" className="btn-ghost">
              What we do ↓
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-7">
          <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-black shadow-[0_50px_110px_-40px_rgba(63,224,208,0.35)]">
            {/* poster first, the loop on top once it can play */}
            <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${FILM.poster})` }} aria-hidden="true" />
            {load && (
              <video
                ref={bg}
                src={FILM.src}
                muted
                loop
                playsInline
                autoPlay
                preload="auto"
                aria-label="VES film"
                className="absolute inset-0 h-full w-full object-cover"
              />
            )}
            <button
              type="button"
              onClick={() => setSound((v) => !v)}
              aria-label={sound ? 'Turn sound off' : 'Turn sound on'}
              aria-pressed={sound}
              className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white ring-1 ring-white/30 backdrop-blur-md transition-colors hover:bg-white/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-volt-400"
            >
              {sound ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
            </button>
          </div>
        </Reveal>
      </div>

      <FilmModal open={open} onClose={() => setOpen(false)} />
    </section>
  )
}

function FilmModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  if (!mounted) return null
  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="VES film"
        >
          <motion.div
            initial={{ scale: 0.95, y: 10 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 10 }}
            className="relative w-full max-w-6xl"
            onClick={(e) => e.stopPropagation()}
          >
            <video src={FILM.src} poster={FILM.poster} controls autoPlay playsInline className="aspect-video w-full rounded-xl bg-black" />
            <button
              type="button"
              onClick={onClose}
              className="absolute -top-12 right-0 rounded-lg px-3 py-2 text-sm font-medium text-white/70 transition-colors hover:text-white"
            >
              Close ✕
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  )
}
