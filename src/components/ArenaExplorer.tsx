import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Check, Plus } from 'lucide-react'
import { VENUE_ZONES } from '../data/venue'
import { cn, formatCurrency } from '../lib/utils'
import { LiquidGlass } from './LiquidGlass'

interface ArenaExplorerProps {
  selectedPassZones: string[]
  onTogglePassZone: (zoneId: string) => void
}

export function ArenaExplorer({ selectedPassZones, onTogglePassZone }: ArenaExplorerProps) {
  const [selectedId, setSelectedId] = useState(VENUE_ZONES[0].id)
  const prefersReduced = useReducedMotion()

  const active = VENUE_ZONES.find((z) => z.id === selectedId) ?? VENUE_ZONES[0]
  const inPass = selectedPassZones.includes(active.id)

  return (
    <section id="zones" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="max-w-[580px]">
          <h2 className="font-display text-[clamp(2rem,3.6vw,3.05rem)] font-bold leading-[1.04] tracking-[-0.035em] text-[#16221F]">
            Four worlds beneath one open ceiling.
          </h2>
          <p className="mt-3 text-[16px] leading-[1.6] text-[#435550]">
            Select any attraction to inspect specs, session length, and add it straight
            into your custom group pass.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          <div role="tablist" aria-label="GO.Land attractions" className="flex flex-col gap-2.5 lg:col-span-4">
            {VENUE_ZONES.map((zone) => {
              const isSelected = zone.id === active.id
              const isAdded = selectedPassZones.includes(zone.id)
              return (
                <button
                  key={zone.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(zone.id)}
                  className={cn(
                    'press-tactile relative rounded-[22px] p-5 text-left transition-colors',
                    isSelected ? 'text-[#16221F]' : 'hover:bg-white/35'
                  )}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="glass-zone-active"
                      transition={{ type: 'spring', stiffness: 390, damping: 32 }}
                      className="liquid-glass-strong absolute inset-0 rounded-[22px]"
                      aria-hidden="true"
                    />
                  )}
                  <div className="relative z-10 flex items-start justify-between gap-3">
                    <div>
                      <span className="block font-display text-[18px] font-bold tracking-[-0.02em] text-[#16221F]">
                        {zone.name}
                      </span>
                      <span className="mt-1 block text-[13.5px] leading-[1.45] text-[#435550]">
                        {zone.tagline}
                      </span>
                    </div>
                    <span className="font-mono-data shrink-0 pt-0.5 text-[13px] font-medium text-[#1F5B48]">
                      {formatCurrency(zone.pricePerGuest)}
                    </span>
                  </div>
                  <div className="relative z-10 mt-3 flex items-center gap-3 text-[12.5px] font-medium text-[#52655F]">
                    <span className="tabular-nums">{zone.durationMin} min</span>
                    <span aria-hidden="true">·</span>
                    <span>{zone.capacityLabel}</span>
                    {isAdded && (
                      <span className="ml-auto inline-flex items-center gap-1 rounded-full border border-white/80 bg-[#1F5B48]/12 px-2.5 py-0.5 text-[11.5px] font-semibold text-[#1F5B48]">
                        <Check size={12} aria-hidden="true" />
                        In pass
                      </span>
                    )}
                  </div>
                </button>
              )
            })}
          </div>

          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.article
                key={active.id}
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.99 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.99 }}
                transition={{ duration: 0.34, ease: [0.23, 1, 0.32, 1] }}
              >
                <LiquidGlass strong interactive radiusClass="rounded-[30px]" className="p-3 sm:p-4">
                  <div className="relative aspect-[16/9] overflow-hidden rounded-[22px] bg-[#E8F0ED]">
                    <motion.img
                      src={active.image}
                      alt={active.imageAlt}
                      width={1600}
                      height={900}
                      initial={prefersReduced ? false : { scale: 1.04 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.65, ease: [0.23, 1, 0.32, 1] }}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="p-4 pt-6 sm:p-6">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <h3 className="font-display text-[24px] font-bold tracking-[-0.03em] text-[#16221F] sm:text-[28px]">
                          {active.name}
                        </h3>
                        <p className="mt-2 max-w-[58ch] text-[15px] leading-[1.6] text-[#435550]">
                          {active.description}
                        </p>
                      </div>
                      <span className="liquid-pill rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold text-[#1F5B48]">
                        {active.levelLabel}
                      </span>
                    </div>

                    <ul className="mt-6 grid grid-cols-1 gap-3 border-y border-white/65 py-5 sm:grid-cols-3">
                      {active.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-[13.5px] leading-[1.45] text-[#16221F]">
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-gradient-to-br from-[#6EB596] to-[#F0AE62]"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                      <div className="flex flex-wrap items-center gap-6">
                        <div>
                          <span className="block text-[12px] text-[#52655F]">Per guest</span>
                          <span className="font-display text-[24px] font-bold text-[#16221F] tabular-nums">
                            {formatCurrency(active.pricePerGuest)}
                          </span>
                        </div>
                        <div>
                          <span className="block text-[12px] text-[#52655F]">Duration</span>
                          <span className="font-display text-[20px] font-bold text-[#16221F] tabular-nums">
                            {active.durationMin}&nbsp;min
                          </span>
                        </div>
                        <div>
                          <span className="block text-[12px] text-[#52655F]">Ages</span>
                          <span className="font-display text-[20px] font-bold text-[#16221F]">
                            {active.ageLabel}
                          </span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => onTogglePassZone(active.id)}
                        className={cn(
                          'press-tactile inline-flex items-center gap-2 rounded-full px-5 py-3 text-[14.5px] font-semibold',
                          inPass
                            ? 'liquid-pill text-[#1F5B48] hover:bg-white/85'
                            : 'bg-[#1F5B48] text-[#F4F7F6] shadow-[0_12px_24px_-10px_rgba(31,91,72,0.5)] hover:bg-[#174637]'
                        )}
                      >
                        {inPass ? (
                          <>
                            <Check size={16} aria-hidden="true" />
                            Added to Pass
                          </>
                        ) : (
                          <>
                            <Plus size={16} aria-hidden="true" />
                            Add to My Pass
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </LiquidGlass>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
