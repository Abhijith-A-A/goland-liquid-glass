import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { FAQ_ITEMS, VENUE_META } from '../data/venue'
import { LiquidGlass } from './LiquidGlass'

export function VenueFaq() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id)
  const prefersReduced = useReducedMotion()

  return (
    <section id="faq" className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-[clamp(1.9rem,3.2vw,2.5rem)] font-bold tracking-[-0.035em] text-[#16221F]">
              Plan your visit.
            </h2>
            <LiquidGlass radiusClass="rounded-[24px]" className="mt-6 p-5">
              <h3 className="font-display text-[15px] font-bold text-[#16221F]">Opening hours</h3>
              <dl className="mt-3 space-y-2 text-[14px]">
                {VENUE_META.hours.map((row) => (
                  <div key={row.days} className="flex items-center justify-between gap-4 border-b border-white/65 pb-2 last:border-b-0 last:pb-0">
                    <dt className="text-[#435550]">{row.days}</dt>
                    <dd className="font-mono-data text-[13px] text-[#16221F]">{row.time}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-[12.5px] leading-[1.5] text-[#52655F]">{VENUE_META.addressPlaceholder}</p>
            </LiquidGlass>
          </div>

          <div className="lg:col-span-8">
            <LiquidGlass strong radiusClass="rounded-[28px]" className="divide-y divide-white/70 px-6 sm:px-8">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openId === item.id
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="press-tactile flex w-full items-center justify-between gap-4 py-5 text-left"
                    >
                      <span className="font-display text-[17.5px] font-bold tracking-[-0.02em] text-[#16221F]">
                        {item.question}
                      </span>
                      <motion.span
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                        className="liquid-pill flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#16221F]"
                        aria-hidden="true"
                      >
                        <Plus size={16} />
                      </motion.span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`faq-panel-${item.id}`}
                          initial={prefersReduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={prefersReduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="max-w-[66ch] pb-5 pr-8 text-[15px] leading-[1.6] text-[#435550]">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </LiquidGlass>
          </div>
        </div>
      </div>
    </section>
  )
}
