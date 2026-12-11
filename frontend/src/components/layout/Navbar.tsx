'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'

/** `section` links scroll on the home page and navigate there from other pages. */
const LINKS = [
  { label: 'Services', href: '/#services', section: 'services' },
  { label: 'ELEC-HUB', href: '/#elechub', section: 'elechub' },
  { label: 'About', href: '/#about', section: 'about' },
  { label: 'Contact', href: '/contact' },
] as const

type NavLink = (typeof LINKS)[number]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const router = useRouter()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Arriving on the home page with a #hash: scroll to that section once it exists
  useEffect(() => {
    if (pathname !== '/') return
    const id = window.location.hash.replace('#', '')
    if (id) setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120)
  }, [pathname])

  useEffect(() => setOpen(false), [pathname])

  // Lock page scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const go = (e: React.MouseEvent, link: NavLink) => {
    setOpen(false)
    if (!('section' in link)) return
    e.preventDefault()
    if (pathname !== '/') router.push(link.href)
    else document.getElementById(link.section)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <nav
        className={`sticky top-0 z-50 border-b border-white/15 transition-colors duration-300 ${
          scrolled || open ? 'bg-night/95 backdrop-blur-md' : 'bg-transparent'
        }`}
      >
        <div className="shell flex h-16 items-center justify-between gap-6">
          <Link href="/" className="flex items-center gap-3" aria-label="VES home">
            <Image src="/brand/ves-mark-white.png" alt="VES" width={650} height={274} priority className="h-7 w-auto" />
            <span className="hidden border-l border-white/20 pl-3 text-[11px] font-medium leading-tight text-white/60 sm:block">
              Vincere
              <br />
              Engineering Services
            </span>
          </Link>

          <ul className="hidden items-center gap-1 md:flex">
            {LINKS.map((l) => {
              const active = !('section' in l) && pathname === l.href
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={(e) => go(e, l)}
                    className={`rounded-lg px-3.5 py-2 text-[15px] font-medium transition-colors ${
                      active ? 'text-white' : 'text-white/65 hover:text-white'
                    }`}
                  >
                    {l.label}
                  </Link>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-2">
            <Link href="/contact" className="btn-primary hidden !py-2 md:inline-flex">
              Start a project <span aria-hidden="true">→</span>
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="relative flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 bg-white/5 md:hidden"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
            >
              <span className={`absolute h-px w-4 bg-white transition-transform duration-300 ${open ? 'rotate-45' : '-translate-y-1'}`} />
              <span className={`absolute h-px w-4 bg-white transition-transform duration-300 ${open ? '-rotate-45' : 'translate-y-1'}`} />
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 bottom-0 top-16 z-40 bg-night md:hidden"
          >
            <ul className="shell flex flex-col pt-6">
              {LINKS.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i }}
                  className="border-b border-white/10"
                >
                  <Link href={l.href} onClick={(e) => go(e, l)} className="block py-5">
                    <span className="font-display text-3xl font-medium tracking-tight text-white">{l.label}</span>
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="shell mt-8">
              <Link href="/contact" className="btn-primary w-full">
                Start a project <span aria-hidden="true">→</span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
