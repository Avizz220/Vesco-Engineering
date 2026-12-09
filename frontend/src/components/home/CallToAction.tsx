import Link from 'next/link'
import GridBackdrop from '@/components/iso/GridBackdrop'
import { Reveal } from '@/components/motion/primitives'
import { COMPANY } from '@/data/company'

export default function CallToAction() {
  return (
    <section className="relative overflow-hidden border-t border-ink/10 py-20 sm:py-28">
      <GridBackdrop />
      <div className="shell relative">
        <Reveal className="panel mx-auto max-w-4xl px-6 py-12 text-center shadow-[0_40px_80px_-50px_rgba(23,70,156,0.5)] sm:px-12 sm:py-16">
          <p className="eyebrow">Start a project</p>
          <h2 className="h-section mx-auto mt-4 max-w-2xl text-balance">Have something to build, wire or automate?</h2>
          <p className="lead mx-auto mt-4 max-w-xl">Tell us what you need. We will come back with a plan, a timeline and a clear price.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/contact" className="btn-primary">
              Start a project <span aria-hidden="true">→</span>
            </Link>
            <a href={COMPANY.phoneHref} className="btn-secondary">
              Call {COMPANY.phone}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
