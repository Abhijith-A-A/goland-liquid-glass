import { useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { MoveHorizontal } from 'lucide-react'
import { ENTRANCE_COMPARE } from '../data/venue'
import { LiquidGlass } from './LiquidGlass'

export function ComparisonSlider() {
  const [percent, setPercent] = useState(50)
  const [dragging, setDragging] = useState(false)
  const trackRef = useRef<HTMLDivElement>(null)
  const prefersReduced = useReducedMotion()

  const updateFromClientX = (clientX: number) => {
    const el = trackRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    setPercent(Math.min(92, Math.max(8, ((clientX - rect.left) / rect.width) * 100)))
  }

  return (
    <section id="compare" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-[560px]">
            <h2 className="font-display text-[clamp(1.9rem,3.4vw,2.85rem)] font-bold leading-[1.06] tracking-[-0.035em] text-[#16221F]">
              Slide between entrance and catwalk.
            </h2>
            <p className="mt-2.5 text-[15.5px] leading-[1.6] text-[#435550]">
              Drag across the glass frame to compare the stone archway with the
              two-story Laser Tag maze inside.
            </p>
          </div>
          <div className="flex items-center gap-2 text-[13px] font-medium text-[#16221F]">
            <button
              type="button"
              onClick={() => setPercent(85)}
              className="press-tactile liquid-pill rounded-full px-4 py-1.5 hover:bg-white/85"
            >
              Entrance
            </button>
            <button
              type="button"
              onClick={() => setPercent(15)}
              className="press-tactile liquid-pill rounded-full px-4 py-1.5 hover:bg-white/85"
            >
              Inside
            </button>
          </div>
        </div>

        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
          className="mt-8"
        >
          <LiquidGlass strong radiusClass="rounded-[30px]" className="p-2.5 sm:p-3.5">
            <div
              ref={trackRef}
              role="slider"
              tabIndex={0}
              aria-label="Compare Laser Tag entrance and upper catwalk"
              aria-valuemin={8}
              aria-valuemax={92}
              aria-valuenow={Math.round(percent)}
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId)
                setDragging(true)
                updateFromClientX(e.clientX)
              }}
              onPointerMove={(e) => dragging && updateFromClientX(e.clientX)}
              onPointerUp={() => setDragging(false)}
              onPointerCancel={() => setDragging(false)}
              onKeyDown={(e) => {
                if (e.key === 'ArrowLeft') { e.preventDefault(); setPercent((p) => Math.max(8, p - 5)) }
                if (e.key === 'ArrowRight') { e.preventDefault(); setPercent((p) => Math.min(92, p + 5)) }
              }}
              className="relative aspect-[16/9] max-h-[560px] w-full cursor-ew-resize select-none overflow-hidden rounded-[22px] bg-[#E8F0ED] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1F5B48]"
              style={{ touchAction: 'none' }}
            >
              <img src={ENTRANCE_COMPARE.interior.image} alt={ENTRANCE_COMPARE.interior.caption} draggable={false} className="h-full w-full object-cover" />
              <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}>
                <img src={ENTRANCE_COMPARE.exterior.image} alt={ENTRANCE_COMPARE.exterior.caption} draggable={false} className="h-full w-full object-cover" />
              </div>

              <span className="liquid-pill pointer-events-none absolute left-4 top-4 rounded-full px-3.5 py-1.5 font-display text-[12px] font-bold text-[#16221F]">
                {ENTRANCE_COMPARE.exterior.label}
              </span>
              <span className="liquid-pill pointer-events-none absolute right-4 top-4 rounded-full px-3.5 py-1.5 font-display text-[12px] font-bold text-[#16221F]">
                {ENTRANCE_COMPARE.interior.label}
              </span>

              <div className="pointer-events-none absolute inset-y-0 w-[2px] bg-white/95" style={{ left: `${percent}%` }}>
                <div className="liquid-glass-strong absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-[#16221F]">
                  <MoveHorizontal size={18} aria-hidden="true" />
                </div>
              </div>
            </div>
          </LiquidGlass>
        </motion.div>
      </div>
    </section>
  )
}
