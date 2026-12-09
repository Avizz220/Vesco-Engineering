'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Suspense, useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import SuccessModal from '@/components/ui/SuccessModal'
import ErrorModal from '@/components/ui/ErrorModal'
import SocialIcon from '@/components/layout/SocialIcon'
import CircuitBackdrop from '@/components/fx/CircuitBackdrop'
import { COMPANY, ELECHUB, SERVICES, SOCIALS } from '@/data/company'

const EASE = [0.22, 1, 0.36, 1] as const
const RATING_LABELS = ['', 'Needs Improvement', 'Fair', 'Good', 'Great!', 'Excellent!']

// useSearchParams needs a Suspense boundary so the page can still be pre-rendered
export default function ContactPage() {
  return (
    <Suspense>
      <Contact />
    </Suspense>
  )
}

const TOPICS = [...SERVICES.map((s) => ({ id: s.id, label: s.name })), { id: 'elechub', label: `${ELECHUB.name} access` }, { id: 'other', label: 'Something else' }]


function Contact() {
  const searchParams = useSearchParams()
  const preset = searchParams.get('service')
  const [topic, setTopic] = useState(TOPICS.find((t) => t.id === preset)?.label ?? '')
  const [rating, setRating] = useState(0)
  const [hoveredRating, setHoveredRating] = useState(0)
  const [showSuccess, setShowSuccess] = useState(false)
  const [showError, setShowError] = useState(false)

  // FormSubmit sends the visitor back here with ?success=true or ?error=true
  useEffect(() => {
    if (searchParams.get('success') === 'true') setShowSuccess(true)
    else if (searchParams.get('error') === 'true') setShowError(true)
  }, [searchParams])

  const handleCloseModal = () => {
    setShowSuccess(false)
    setShowError(false)
    window.history.replaceState({}, '', '/contact')
  }

  const origin = typeof window !== 'undefined' ? window.location.origin : ''

  return (
    <div className="min-h-screen">
      <header className="relative -mt-16 overflow-hidden bg-night pt-16 text-white">
        <CircuitBackdrop density={10} seed={21} />
        <div className="shell relative py-14 sm:py-20">
          <p className="eyebrow-dark">Contact</p>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }} className="mt-6 max-w-2xl">
            <h1 className="font-display text-5xl font-semibold leading-[1.02] tracking-[-0.04em] sm:text-7xl">Start a project.</h1>
            <p className="lead-dark mt-5">
              Wiring a home or a factory, a design to check, or a system to build: tell us what you need and we will reply by email.
            </p>
          </motion.div>
        </div>
      </header>

      <div className="shell grid gap-10 py-14 sm:py-16 lg:grid-cols-12 lg:gap-12">
        {/* Contact details */}
        <motion.aside
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
          className="space-y-4 lg:col-span-4"
        >
          <p className="eyebrow">Talk to us directly</p>
          {[
            { k: 'Email', v: COMPANY.email, href: `mailto:${COMPANY.email}` },
            { k: 'Phone', v: COMPANY.phone, href: COMPANY.phoneHref },
          ].map((c) => (
            <a key={c.k} href={c.href} className="panel group flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:border-volt/40">
              <span>
                <span className="meta block">{c.k}</span>
                <span className="mt-1 block font-display text-lg font-medium tracking-tight text-ink">{c.v}</span>
              </span>
              <span aria-hidden="true" className="text-ink/40 transition-transform group-hover:translate-x-1 group-hover:text-volt-600">
                →
              </span>
            </a>
          ))}

          <div className="panel px-5 py-4">
            <p className="meta">Follow VES</p>
            <div className="mt-3 flex gap-2">
              {SOCIALS.map((s) => (
                <a
                  key={s.href}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-md border border-ink/15 text-ink/70 transition-colors hover:border-volt hover:text-volt-600"
                >
                  <SocialIcon label={s.label} />
                </a>
              ))}
            </div>
          </div>
        </motion.aside>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: EASE }}
          className="lg:col-span-8"
        >
          <div className="panel p-6 shadow-[0_40px_80px_-50px_rgba(23,70,156,0.5)] sm:p-8">
            <div className="flex items-center justify-between border-b border-ink/10 pb-4">
              <h2 className="font-display text-xl font-medium tracking-tight text-ink">Project brief</h2>
              <span className="meta">Replies by email</span>
            </div>

            <form action="https://formsubmit.co/ahirushan629@gmail.com" method="POST" className="mt-7 space-y-5">
              {/* FormSubmit configuration */}
              <input type="hidden" name="_subject" value="New Contact Form Submission from VESCO Website" />
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_template" value="table" />
              <input type="hidden" name="_next" value={`${origin}/contact?success=true`} />
              <input type="hidden" name="_error" value={`${origin}/contact?error=true`} />
              <input type="hidden" name="_cc" value="contact@vesco.lk" />

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="label">
                    Name*
                  </label>
                  <input id="name" type="text" name="name" required className="field" placeholder="Your full name" />
                </div>
                <div>
                  <label htmlFor="email" className="label">
                    Email*
                  </label>
                  <input id="email" type="email" name="email" required className="field" placeholder="your.email@example.com" />
                </div>
              </div>

              <div>
                <label htmlFor="service" className="label">
                  What is it about?
                </label>
                <select id="service" name="service" value={topic} onChange={(e) => setTopic(e.target.value)} className="field">
                  <option value="">Choose a topic</option>
                  {TOPICS.map((t) => (
                    <option key={t.id} value={t.label}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <span className="label">Rating*</span>
                <div className="flex items-center gap-1" onMouseLeave={() => setHoveredRating(0)}>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <label key={star} className="cursor-pointer p-0.5 transition-transform hover:scale-110">
                      <input
                        type="radio"
                        name="rating"
                        value={star}
                        required
                        className="sr-only"
                        onChange={() => setRating(star)}
                      />
                      <svg
                        className={`h-7 w-7 transition-colors ${
                          star <= (hoveredRating || rating) ? 'fill-current text-gold' : 'text-ink/20'
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        onMouseEnter={() => setHoveredRating(star)}
                        aria-label={`${star} star${star > 1 ? 's' : ''}`}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
                        />
                      </svg>
                    </label>
                  ))}
                  {(hoveredRating || rating) > 0 && (
                    <span className="ml-3 text-sm text-ink/55">{RATING_LABELS[hoveredRating || rating]}</span>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="questions" className="label">
                  Questions*
                </label>
                <textarea
                  id="questions"
                  name="questions"
                  required
                  rows={3}
                  className="field resize-none"
                  placeholder="Any questions you have for us..."
                />
              </div>

              <div>
                <label htmlFor="feedback" className="label">
                  Feedback <span className="font-normal text-ink/40">(optional)</span>
                </label>
                <textarea
                  id="feedback"
                  name="feedback"
                  rows={4}
                  className="field resize-none"
                  placeholder="Share your feedback with us..."
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="affiliation" className="label">
                    University/Industry/Job <span className="font-normal text-ink/40">(optional)</span>
                  </label>
                  <input id="affiliation" type="text" name="affiliation" className="field" placeholder="e.g., Software Engineer" />
                </div>
                <div>
                  <label htmlFor="field" className="label">
                    Field <span className="font-normal text-ink/40">(optional)</span>
                  </label>
                  <input
                    id="field"
                    type="text"
                    name="field"
                    className="field"
                    placeholder="e.g., Computer Science, Electrical Engineering"
                  />
                </div>
              </div>

              <button type="submit" className="btn-primary group w-full !py-3.5 sm:w-auto">
                Send brief
                <span className="transition-transform group-hover:translate-x-0.5">→</span>
              </button>
            </form>
          </div>
        </motion.div>
      </div>

      <SuccessModal
        isOpen={showSuccess}
        onClose={handleCloseModal}
        title="Form Submitted Successfully!"
        message="Thank you for contacting us. We've received your message and will get back to you shortly via email."
      />

      <ErrorModal
        isOpen={showError}
        onClose={handleCloseModal}
        title="Submission Failed"
        message="There was an error submitting your form. Please try again or contact us directly via email."
      />
    </div>
  )
}
