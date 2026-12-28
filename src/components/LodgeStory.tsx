import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ImagePlus } from 'lucide-react'
import { FUTURE_MEDIA_SLOTS } from '../data/venue'
import { LiquidGlass } from './LiquidGlass'

export function LodgeStory() {
  const ref = useRef<HTMLElement>(null)
  const prefersReduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const yA = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [22, -20])
  const yB = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [-16, 20])

  return (
    <section ref={ref} className="overflow-hidden py-16 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="grid grid-cols-12 gap-4 lg:col-span-7">
            <motion.div style={{ y: yA }} className="col-span-7">
              <LiquidGlass strong radiusClass="rounded-[26px]" className="p-2">
                <img
                  src="./images/bowling-lanes.jpg"
                  alt="Warm maple bowling lanes and cognac leather seating facing daylight windows."
                  width={1200}
                  height={800}
                  loading="lazy"
                  className="aspect-[4/3] w-full rounded-[20px] object-cover"
                />
              </LiquidGlass>
            </motion.div>
            <motion.div style={{ y: yB }} className="col-span-5 mt-8 sm:mt-14">
              <LiquidGlass strong radiusClass="rounded-[26px]" className="p-2">
                <img
                  src="./images/vr-arena.jpg"
                  alt="Friends cheering beside the geometric green and amber GO.Land VR floor."
                  width={1000}
                  height={800}
                  loading="lazy"
                  className="aspect-[4/5] w-full rounded-[20px] object-cover"
                />
              </LiquidGlass>
            </motion.div>
          </div>

          <div className="lg:col-span-5">
            <h2 className="font-display text-[clamp(1.95rem,3.3vw,2.8rem)] font-bold leading-[1.06] tracking-[-0.035em] text-[#16221F]">
              Built for natural light, not dark basements.
            </h2>
            <p className="mt-4 text-[16px] leading-[1.65] text-[#435550]">
              Timber pillars, dry-stack stone, and wide hillside windows keep the hall
              bright and calm while games stay energetic.
            </p>

            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {FUTURE_MEDIA_SLOTS.map((slot) => (
                <LiquidGlass
                  key={slot.id}
                  radiusClass="rounded-[20px]"
                  className="border-dashed border-white/90 p-4"
                >
                  <div className="flex items-center gap-2 text-[#16221F]">
                    <ImagePlus size={16} aria-hidden="true" className="shrink-0 text-[#1F5B48]" />
                    <span className="font-display text-[13px] font-bold">{slot.title}</span>
                  </div>
                  <p className="mt-1.5 text-[12.5px] leading-[1.45] text-[#435550]">
                    {slot.hint}
                  </p>
                </LiquidGlass>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
