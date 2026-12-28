import { useEffect, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { VENUE_ZONES } from '../data/venue'
import { cn } from '../lib/utils'
import { LiquidGlass } from './LiquidGlass'

interface HeroSectionProps {
  onOpenBooking: () => void
  onJumpToPass: () => void
}

export function HeroSection({ onOpenBooking, onJumpToPass }: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const prefersReduced = useReducedMotion()

  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const spx = useSpring(px, { stiffness: 120, damping: 24 })
  const spy = useSpring(py, { stiffness: 120, damping: 24 })

  const tiltX = useTransform(spy, [-1, 1], prefersReduced ? [0, 0] : [2.5, -2.5])
  const tiltY = useTransform(spx, [-1, 1], prefersReduced ? [0, 0] : [-3, 3])

  useEffect(() => {
    if (paused || prefersReduced) return
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % VENUE_ZONES.length)
    }, 5600)
    return () => window.clearInterval(timer)
  }, [paused, prefersReduced])

  const activeZone = VENUE_ZONES[activeIndex]

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReduced) return
    const rect = e.currentTarget.getBoundingClientRect()
    px.set(((e.clientX - rect.left) / rect.width) * 2 - 1)
    py.set(((e.clientY - rect.top) / rect.height) * 2 - 1)
  }

  return (
    <section
      id="top"
      onMouseMove={onMove}
      onMouseLeave={() => {
        px.set(0)
        py.set(0)
      }}
      className="relative pt-[108px] pb-16 sm:pt-[126px] sm:pb-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left frosted editorial headline block */}
          <div className="lg:col-span-5">
            <motion.h1
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.23, 1, 0.32, 1] }}
              className="font-display text-[clamp(2.55rem,5vw,4.35rem)] font-bold leading-[1.01] tracking-[-0.04em] text-[#16221F]"
            >
              Play framed in light and glass.
            </motion.h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.23, 1, 0.32, 1] }}
              className="mt-5 max-w-[42ch] text-[16.5px] leading-[1.6] text-[#435550]"
            >
              Free-roam VR, a two-story Western Saloon laser tag arena, sunlit maple
              bowling lanes, and an upstairs event mezzanine.
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16, ease: [0.23, 1, 0.32, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <button
                type="button"
                onClick={onOpenBooking}
                className="press-tactile inline-flex items-center gap-2 rounded-full bg-[#1F5B48] px-6 py-3.5 text-[15px] font-semibold text-[#F4F7F6] shadow-[0_14px_30px_-12px_rgba(31,91,72,0.55)] hover:bg-[#174637]"
              >
                Book Your Visit
                <ArrowRight size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onJumpToPass}
                className="press-tactile liquid-pill inline-flex items-center rounded-full px-6 py-3.5 text-[15px] font-semibold text-[#16221F] hover:bg-white/80"
              >
                Build a Pass
              </button>
            </motion.div>

            {/* Frosted glass stats strip */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="mt-10"
            >
              <LiquidGlass interactive radiusClass="rounded-[22px]" className="p-4 sm:p-5">
                <dl className="grid grid-cols-3 gap-3">
                  <div>
                    <dt className="text-[12px] font-medium text-[#52655F]">Zones</dt>
                    <dd className="mt-1 whitespace-nowrap font-display text-[18px] font-bold tracking-[-0.02em] text-[#16221F] tabular-nums sm:text-[21px]">
                      4 Worlds
                    </dd>
                  </div>
                  <div className="border-l border-white/70 pl-3">
                    <dt className="text-[12px] font-medium text-[#52655F]">Laser Tag</dt>
                    <dd className="mt-1 whitespace-nowrap font-display text-[18px] font-bold tracking-[-0.02em] text-[#16221F] tabular-nums sm:text-[21px]">
                      2 Stories
                    </dd>
                  </div>
                  <div className="border-l border-white/70 pl-3">
                    <dt className="text-[12px] font-medium text-[#52655F]">Open Daily</dt>
                    <dd className="mt-1 whitespace-nowrap font-display text-[18px] font-bold tracking-[-0.02em] text-[#16221F] tabular-nums sm:text-[21px]">
                      10:00+
                    </dd>
                  </div>
                </dl>
              </LiquidGlass>
            </motion.div>
          </div>

          {/* Right liquid-glass framed photo stage with subtle 3D pointer tilt */}
          <div
            className="lg:col-span-7"
            style={{ perspective: 1200 }}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <motion.div style={{ rotateX: tiltX, rotateY: tiltY }}>
              <LiquidGlass
                strong
                interactive
                radiusClass="rounded-[30px]"
                className="p-2.5 sm:p-3.5"
              >
                <div className="relative aspect-[16/10] overflow-hidden rounded-[22px] bg-[#E8F0ED]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeZone.id}
                      initial={
                        prefersReduced
                          ? { opacity: 0 }
                          : { opacity: 0.45, clipPath: 'inset(0 0 0 100%)' }
                      }
                      animate={{ opacity: 1, clipPath: 'inset(0 0 0 0%)' }}
                      exit={
                        prefersReduced
                          ? { opacity: 0 }
                          : { opacity: 0.35, scale: 1.03 }
                      }
                      transition={{ duration: 0.55, ease: [0.77, 0, 0.175, 1] }}
                      className="h-full w-full"
                    >
                      <img
                        src={activeZone.image}
                        alt={activeZone.imageAlt}
                        width={1600}
                        height={1000}
                        fetchPriority={activeIndex === 0 ? 'high' : 'auto'}
                        className="h-full w-full object-cover"
                      />
                    </motion.div>
                  </AnimatePresence>

                  {/* Frosted liquid glass floating caption pill */}
                  <div className="absolute inset-x-3 bottom-3 sm:inset-x-4 sm:bottom-4">
                    <div className="flex items-end justify-between gap-3 rounded-[18px] border border-white/75 bg-white/62 px-4 py-3 backdrop-blur-xl backdrop-saturate-[185%] shadow-[inset_1px_1px_0_rgba(255,255,255,0.85),0_12px_28px_-12px_rgba(22,34,31,0.28)]">
                      <div>
                        <p className="font-display text-[17px] font-bold tracking-[-0.02em] text-[#16221F] sm:text-[20px]">
                          {activeZone.name}
                        </p>
                        <p className="text-[13px] text-[#33443F] sm:text-[13.5px]">
                          {activeZone.tagline}
                        </p>
                      </div>
                      <span className="font-mono-data hidden shrink-0 rounded-full border border-white/90 bg-white/75 px-3 py-1 text-[12px] font-medium text-[#1F5B48] sm:inline-block">
                        {activeZone.durationMin}&nbsp;min
                      </span>
                    </div>
                  </div>
                </div>
              </LiquidGlass>

              {/* Floating frosted zone tabs */}
              <div
                role="tablist"
                aria-label="Preview lodge zones"
                className="mt-4 flex flex-wrap items-center gap-2"
              >
                {VENUE_ZONES.map((zone, idx) => {
                  const selected = idx === activeIndex
                  return (
                    <button
                      key={zone.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => {
                        setActiveIndex(idx)
                        setPaused(true)
                      }}
                      className={cn(
                        'press-tactile relative rounded-full px-4 py-2 text-[13.5px] font-medium transition-colors',
                        selected
                          ? 'text-[#F4F7F6]'
                          : 'liquid-pill text-[#435550] hover:text-[#16221F]'
                      )}
                    >
                      {selected && (
                        <motion.span
                          layoutId="hero-glass-tab"
                          transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-[#1F5B48] shadow-[0_8px_18px_-8px_rgba(31,91,72,0.55)]"
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10">{zone.shortLabel}</span>
                    </button>
                  )
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
