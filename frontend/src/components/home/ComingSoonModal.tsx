'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { X, Mail, Phone } from 'lucide-react'

interface ComingSoonModalProps {
  isOpen: boolean
  onClose: () => void
  serviceName: string
}

const ComingSoonModal = ({ isOpen, onClose, serviceName }: ComingSoonModalProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-ink/40 backdrop-blur-sm"
          />

          {/* Modal */}
          <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-ink/10 p-6">
                <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">{serviceName}</h2>
                <button
                  onClick={onClose}
                  className="rounded-full p-2 transition-colors hover:bg-mist"
                >
                  <X className="h-5 w-5 text-ink/50" />
                </button>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="mb-6">
                  <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-gold/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gold-600">
                    Coming Soon
                  </span>
                  <p className="text-base text-ink/65">
                    We're working hard to bring you <span className="font-semibold text-ink">{serviceName}</span>. 
                    Get in touch with us for more information or to be notified when we launch.
                  </p>
                </div>

                <div className="mb-6 rounded-2xl bg-mist p-5">
                  <h3 className="mb-3 font-semibold text-ink">Contact Us</h3>
                  
                  <div className="space-y-3">
                    <a
                      href="mailto:contact@vesco.lk"
                      className="flex items-center gap-3 text-ink/75 transition-colors hover:text-ink"
                    >
                      <Mail className="w-4 h-4" />
                      <span className="text-sm">contact@vesco.lk</span>
                    </a>
                    
                    <a
                      href="tel:0711103585"
                      className="flex items-center gap-3 text-ink/75 transition-colors hover:text-ink"
                    >
                      <Phone className="w-4 h-4" />
                      <span className="text-sm">0711103585</span>
                    </a>
                  </div>
                </div>

                <button
                  onClick={onClose}
                  className="btn-primary w-full"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}

export default ComingSoonModal
