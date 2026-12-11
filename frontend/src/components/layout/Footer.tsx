import Link from 'next/link'
import Image from 'next/image'
import { COMPANY, ELECHUB, SERVICES, SOCIALS } from '@/data/company'
import LocalTime from './LocalTime'
import SocialIcon from './SocialIcon'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden bg-night-900 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(30deg, #fff 0 1px, transparent 1px 44px), repeating-linear-gradient(150deg, #fff 0 1px, transparent 1px 44px)',
        }}
      />

      <div className="shell relative pb-10 pt-16 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Image src="/brand/ves-full-white.png" alt="Vincere Engineering Services" width={911} height={404} className="h-16 w-auto" />
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-white/60">
              A team of engineers building what comes next: electrical installations, software, intelligent systems and the tools that tie them
              together.
            </p>
            <div className="mt-6 flex gap-2">
              {SOCIALS.map((s) => (
                <a
                  key={s.href}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-md border border-white/15 text-white/70 transition-colors hover:border-volt-400 hover:text-volt-300"
                >
                  <SocialIcon label={s.label} />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <p className="text-sm font-semibold text-gold">Services</p>
              <ul className="mt-4 space-y-2.5 text-sm text-white/65">
                {SERVICES.map((s) => (
                  <li key={s.id}>
                    <Link href={`/#${s.id}`} className="transition-colors hover:text-white">
                      {s.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-sm font-semibold text-gold">Platform</p>
              <ul className="mt-4 space-y-2.5 text-sm text-white/65">
                <li>
                  <Link href="/#elechub" className="transition-colors hover:text-white">
                    {ELECHUB.name}
                  </Link>
                </li>
                <li>
                  <Link href="/#about" className="transition-colors hover:text-white">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="transition-colors hover:text-white">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="text-sm font-semibold text-gold">Contact</p>
              <ul className="mt-4 space-y-2.5 text-sm text-white/65">
                <li>
                  <a href={`mailto:${COMPANY.email}`} className="transition-colors hover:text-white">
                    {COMPANY.email}
                  </a>
                </li>
                <li>
                  <a href={COMPANY.phoneHref} className="transition-colors hover:text-white">
                    {COMPANY.phone}
                  </a>
                </li>
                <li>{COMPANY.location}</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {COMPANY.name}
          </p>
          <p className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            Local time <LocalTime showDate={false} className="text-white/70" />
          </p>
        </div>
      </div>
    </footer>
  )
}
