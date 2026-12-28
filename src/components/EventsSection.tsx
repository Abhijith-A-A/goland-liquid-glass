import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { EVENT_PACKAGES, EVENTS_IMAGE } from '../data/venue'
import { cn, formatCurrency } from '../lib/utils'
import { LiquidGlass } from './LiquidGlass'

export function EventsSection({ onBookEvent }: { onBookEvent: (pkg: string) => void }) {
  const [selectedId, setSelectedId] = useState(EVENT_PACKAGES[0].id)
  const prefersReduced = useReducedMotion()
  const pkg = EVENT_PACKAGES.find((p) => p.id === selectedId) ?? EVENT_PACKAGES[0]

  return (
    <section id="events" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <LiquidGlass strong radiusClass="rounded-[28px]" className="p-2.5">
              <img
                src={EVENTS_IMAGE.image}
                alt={EVENTS_IMAGE.alt}
                width={1400}
                height={950}
                loading="lazy"
                className="aspect-[16/11] w-full rounded-[20px] object-cover"
              />
            </LiquidGlass>
          </div>

          <div className="lg:col-span-6">
            <h2 className="font-display text-[clamp(1.95rem,3.4vw,2.8rem)] font-bold leading-[1.06] tracking-[-0.035em] text-[#16221F]">
              Parties above the lanes.
            </h2>
            <p className="mt-3 max-w-[52ch] text-[15.5px] leading-[1.6] text-[#435550]">
              Reserve the upstairs mezzanine for birthdays, team socials, or private
              evenings with hosted game rotations.
            </p>

            <div role="tablist" aria-label="Event packages" className="liquid-pill mt-7 inline-flex flex-wrap gap-1 rounded-full p-1.5">
              {EVENT_PACKAGES.map((item) => {
                const selected = item.id === selectedId
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setSelectedId(item.id)}
                    className={cn(
                      'press-tactile relative rounded-full px-4 py-2 text-[13.5px] font-semibold',
                      selected ? 'text-[#16221F]' : 'text-[#435550]'
                    )}
                  >
                    {selected && (
                      <motion.span
                        layoutId="glass-event-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full border border-white/95 bg-white/90 shadow-[0_4px_12px_-4px_rgba(22,34,31,0.16)]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </button>
                )
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={pkg.id}
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
                className="mt-5"
              >
                <LiquidGlass strong interactive radiusClass="rounded-[26px]" className="p-6 sm:p-7">
                  <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-white/70 pb-4">
                    <h3 className="font-display text-[22px] font-bold tracking-[-0.025em] text-[#16221F]">
                      {pkg.title}
                    </h3>
                    <span className="font-display text-[24px] font-bold text-[#1F5B48] tabular-nums">
                      From {formatCurrency(pkg.startingPrice)}
                    </span>
                  </div>
                  <p className="mt-4 text-[14.5px] leading-[1.6] text-[#435550]">{pkg.summary}</p>
                  <div className="mt-4 flex flex-wrap gap-2 text-[12.5px] font-medium text-[#16221F]">
                    <span className="liquid-pill rounded-full px-3 py-1 tabular-nums">{pkg.duration}</span>
                    <span className="liquid-pill rounded-full px-3 py-1 tabular-nums">{pkg.guestsRange}</span>
                  </div>
                  <ul className="mt-5 space-y-2">
                    {pkg.includes.map((line) => (
                      <li key={line} className="flex items-start gap-2.5 text-[14px] text-[#16221F]">
                        <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1F5B48]" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => onBookEvent(pkg.title)}
                    className="press-tactile mt-6 inline-flex items-center gap-2 rounded-full bg-[#1F5B48] px-5 py-3 text-[14.5px] font-semibold text-[#F4F7F6] hover:bg-[#174637]"
                  >
                    Request {pkg.label}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </button>
                </LiquidGlass>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
