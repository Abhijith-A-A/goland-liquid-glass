import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { cn } from '../lib/utils'

interface NavbarProps {
  onOpenBooking: () => void
  activeSection: string
}

const NAV_LINKS = [
  { id: 'zones', label: 'Zones', href: '#zones' },
  { id: 'compare', label: 'Inside View', href: '#compare' },
  { id: 'pass', label: 'Build Pass', href: '#pass' },
  { id: 'events', label: 'Events', href: '#events' },
  { id: 'faq', label: 'FAQ', href: '#faq' },
]

export function Navbar({ onOpenBooking, activeSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    if (!mobileOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mobileOpen])

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-3 sm:px-6 sm:pt-4">
      <div className="liquid-glass-strong mx-auto flex h-[62px] max-w-[1280px] items-center justify-between rounded-full px-4 sm:px-5">
        <a
          href="#top"
          translate="no"
          className="flex items-center gap-2.5 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1F5B48]"
        >
          <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
            <defs>
              <linearGradient id="brandGlass" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#6EB596" />
                <stop offset="52%" stopColor="#8AC4E0" />
                <stop offset="100%" stopColor="#F0AE62" />
              </linearGradient>
            </defs>
            <rect width="28" height="28" rx="9" fill="url(#brandGlass)" />
            <rect
              x="4"
              y="4"
              width="20"
              height="20"
              rx="6"
              fill="rgba(255,255,255,0.52)"
              stroke="white"
              strokeWidth="1.4"
            />
          </svg>
          <span className="font-display text-[18px] font-bold tracking-[-0.03em] text-[#16221F]">
            GO.Land
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id
            return (
              <a
                key={link.id}
                href={link.href}
                className={cn(
                  'relative rounded-full px-3.5 py-1.5 text-[14px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5B48]',
                  isActive ? 'text-[#16221F]' : 'text-[#435550] hover:text-[#16221F]'
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="glass-nav-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full border border-white/90 bg-white/80 shadow-[0_4px_14px_-6px_rgba(22,34,31,0.18)]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenBooking}
            className="press-tactile hidden rounded-full bg-[#1F5B48] px-5 py-2 text-[13.5px] font-semibold text-[#F4F7F6] shadow-[0_10px_24px_-10px_rgba(31,91,72,0.55)] hover:bg-[#174637] sm:inline-flex"
          >
            Reserve
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
            className="press-tactile liquid-pill inline-flex h-10 w-10 items-center justify-center rounded-full text-[#16221F] md:hidden"
          >
            {mobileOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
            className="liquid-glass-strong mx-auto mt-2 max-w-[1280px] rounded-[24px] p-4 md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-3 text-[16px] font-medium text-[#16221F] hover:bg-white/60"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false)
                  onOpenBooking()
                }}
                className="press-tactile mt-2 w-full rounded-full bg-[#1F5B48] px-5 py-3 text-[15px] font-semibold text-[#F4F7F6]"
              >
                Reserve a Session
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
