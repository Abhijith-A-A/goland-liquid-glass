import { useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { cn } from '../lib/utils'

interface LiquidGlassProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  strong?: boolean
  interactive?: boolean
  radiusClass?: string
}

/**
 * Optical frosted / liquid glass surface with dual-layer inset specular rim
 * and pointer-following glare sheen on fine-pointer devices.
 */
export function LiquidGlass({
  children,
  strong = false,
  interactive = false,
  radiusClass = 'rounded-[28px]',
  className,
  ...props
}: LiquidGlassProps) {
  const ref = useRef<HTMLDivElement>(null)
  const prefersReduced = useReducedMotion()
  const [sheen, setSheen] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 25,
    active: false,
  })

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive || prefersReduced || e.pointerType !== 'mouse') return
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    setSheen({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    })
  }

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={() => setSheen((s) => ({ ...s, active: false }))}
      className={cn(
        'relative overflow-hidden',
        radiusClass,
        strong ? 'liquid-glass-strong' : 'liquid-glass',
        className
      )}
      {...props}
    >
      {interactive && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: sheen.active ? 0.9 : 0,
            background: `radial-gradient(360px circle at ${sheen.x}% ${sheen.y}%, rgba(255,255,255,0.68), transparent 62%)`,
          }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  )
}
