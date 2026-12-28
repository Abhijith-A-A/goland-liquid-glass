import { motion, useReducedMotion } from 'framer-motion'
import { Check, Minus, Plus } from 'lucide-react'
import { VENUE_ZONES } from '../data/venue'
import { cn, formatCurrency } from '../lib/utils'
import { AnimatedNumber } from './AnimatedNumber'
import { LiquidGlass } from './LiquidGlass'

interface PassBuilderProps {
  selectedZones: string[]
  onToggleZone: (id: string) => void
  guests: number
  onChangeGuests: (n: number) => void
  dayType: 'weekday' | 'weekend'
  onChangeDayType: (m: 'weekday' | 'weekend') => void
  onReservePass: () => void
}

export function PassBuilder({
  selectedZones,
  onToggleZone,
  guests,
  onChangeGuests,
  dayType,
  onChangeDayType,
  onReservePass,
}: PassBuilderProps) {
  const prefersReduced = useReducedMotion()
  const activeItems = VENUE_ZONES.filter((z) => selectedZones.includes(z.id))
  const perGuestBase = activeItems.reduce((s, z) => s + z.pricePerGuest, 0)
  const mult = dayType === 'weekend' ? 1.15 : 1
  const subtotal = Math.round(perGuestBase * guests * mult)
  const hasBundle = activeItems.length >= 3
  const discount = hasBundle ? Math.round(subtotal * 0.15) : 0
  const total = subtotal - discount
  const mins = activeItems.reduce((s, z) => s + z.durationMin, 0)

  return (
    <section id="pass" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="max-w-[560px]">
          <h2 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-bold leading-[1.05] tracking-[-0.035em] text-[#16221F]">
            Build your group pass.
          </h2>
          <p className="mt-3 text-[15.5px] leading-[1.6] text-[#435550]">
            Combine 3 or more zones to unlock an automatic 15% lodge bundle discount.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <LiquidGlass strong radiusClass="rounded-[28px]" className="p-6 sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/70 pb-5">
              <div>
                <p className="font-display text-[15px] font-bold text-[#16221F]">Select attractions</p>
                <p className="text-[13px] text-[#52655F]">{activeItems.length} of {VENUE_ZONES.length} selected</p>
              </div>
              <div role="radiogroup" aria-label="Day type" className="liquid-pill inline-flex rounded-full p-1">
                {(['weekday', 'weekend'] as const).map((mode) => {
                  const selected = dayType === mode
                  return (
                    <button
                      key={mode}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => onChangeDayType(mode)}
                      className={cn(
                        'press-tactile relative rounded-full px-4 py-1.5 text-[13px] font-semibold capitalize',
                        selected ? 'text-[#F4F7F6]' : 'text-[#435550]'
                      )}
                    >
                      {selected && (
                        <motion.span
                          layoutId="glass-day-pill"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-[#1F5B48]"
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10">{mode}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {VENUE_ZONES.map((zone) => {
                const checked = selectedZones.includes(zone.id)
                return (
                  <button
                    key={zone.id}
                    type="button"
                    aria-pressed={checked}
                    onClick={() => onToggleZone(zone.id)}
                    className={cn(
                      'press-tactile flex items-start justify-between gap-3 rounded-[20px] border p-4 text-left transition-colors',
                      checked
                        ? 'border-[#1F5B48]/45 bg-[#1F5B48]/10 shadow-[inset_1px_1px_0_rgba(255,255,255,0.8)]'
                        : 'border-white/80 bg-white/45 hover:bg-white/65'
                    )}
                  >
                    <div>
                      <span className="block font-display text-[15px] font-bold text-[#16221F]">
                        {zone.shortLabel}
                      </span>
                      <span className="mt-0.5 block text-[13px] text-[#435550]">
                        {zone.durationMin} min · {formatCurrency(zone.pricePerGuest)} / guest
                      </span>
                    </div>
                    <span
                      aria-hidden="true"
                      className={cn(
                        'mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border',
                        checked
                          ? 'border-[#1F5B48] bg-[#1F5B48] text-[#F4F7F6]'
                          : 'border-white/90 bg-white/70 text-transparent'
                      )}
                    >
                      <Check size={14} />
                    </span>
                  </button>
                )
              })}
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/70 pt-5">
              <div>
                <p className="font-display text-[15px] font-bold text-[#16221F]">Group size</p>
                <p className="text-[13px] text-[#52655F]">1 to 30 guests</p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  aria-label="Decrease guests"
                  disabled={guests <= 1}
                  onClick={() => onChangeGuests(Math.max(1, guests - 1))}
                  className="press-tactile liquid-pill inline-flex h-10 w-10 items-center justify-center rounded-full text-[#16221F] disabled:opacity-40"
                >
                  <Minus size={16} aria-hidden="true" />
                </button>
                <span className="font-display w-12 text-center text-[22px] font-bold text-[#16221F] tabular-nums">
                  {guests}
                </span>
                <button
                  type="button"
                  aria-label="Increase guests"
                  disabled={guests >= 30}
                  onClick={() => onChangeGuests(Math.min(30, guests + 1))}
                  className="press-tactile liquid-pill inline-flex h-10 w-10 items-center justify-center rounded-full text-[#16221F] disabled:opacity-40"
                >
                  <Plus size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
          </LiquidGlass>

          {/* Translucent emerald-tinted summary glass card */}
          <motion.div layout={!prefersReduced} className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-[28px] border border-white/40 bg-gradient-to-br from-[#1F5B48]/92 via-[#246853]/90 to-[#184839]/94 p-6 text-[#F4F7F6] backdrop-blur-2xl shadow-[inset_1.5px_1.5px_0_rgba(255,255,255,0.34),0_22px_50px_-16px_rgba(22,55,44,0.36)] sm:p-8">
              <div>
                <div className="flex items-start justify-between gap-4 border-b border-white/20 pb-5">
                  <div>
                    <h3 className="font-display text-[22px] font-bold tracking-[-0.025em]">Your Lodge Pass</h3>
                    <p className="mt-1 text-[13.5px] text-[#E0ECE7] capitalize">{dayType} · {guests} {guests === 1 ? 'guest' : 'guests'}</p>
                  </div>
                  <span className="font-mono-data rounded-full border border-white/25 bg-white/14 px-3 py-1 text-[12px]">
                    ~{mins}&nbsp;min
                  </span>
                </div>

                <ul className="mt-5 space-y-2.5">
                  {activeItems.length === 0 ? (
                    <li className="rounded-xl bg-white/10 p-4 text-[14px] text-[#E0ECE7]">
                      Select at least one zone to see your estimate.
                    </li>
                  ) : (
                    activeItems.map((z) => (
                      <li key={z.id} className="flex items-center justify-between text-[14.5px]">
                        <span>{z.name}</span>
                        <span className="font-mono-data text-[#DCEAE4]">
                          {formatCurrency(Math.round(z.pricePerGuest * guests * mult))}
                        </span>
                      </li>
                    ))
                  )}
                </ul>

                {hasBundle && (
                  <div className="mt-5 flex items-center justify-between rounded-2xl border border-white/30 bg-[#F0AE62]/90 px-4 py-2.5 text-[13.5px] font-semibold text-[#16221F]">
                    <span>Bundle savings (15% off)</span>
                    <span className="font-mono-data">-{formatCurrency(discount)}</span>
                  </div>
                )}
              </div>

              <div className="mt-8 border-t border-dashed border-white/30 pt-6">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-[14px] text-[#E0ECE7]">Estimated total</span>
                  <AnimatedNumber
                    value={total}
                    prefix="$"
                    className="font-display text-[44px] font-bold leading-none tracking-[-0.04em] tabular-nums"
                  />
                </div>
                <p className="mt-1.5 text-right text-[12.5px] text-[#DCEAE4]">
                  {total > 0 ? `${formatCurrency(Math.round(total / guests))} per guest` : 'Choose an attraction'}
                </p>
                <button
                  type="button"
                  disabled={activeItems.length === 0}
                  onClick={onReservePass}
                  className="press-tactile mt-6 w-full rounded-full bg-white/95 px-6 py-3.5 text-[15px] font-bold text-[#16221F] shadow-[0_10px_24px_-10px_rgba(0,0,0,0.28)] hover:bg-white disabled:opacity-45"
                >
                  Reserve This Pass
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
