import { useEffect, useState } from 'react'
import { animate, useMotionValue, useReducedMotion } from 'framer-motion'

interface AnimatedNumberProps {
  value: number
  prefix?: string
  className?: string
}

export function AnimatedNumber({ value, prefix = '', className }: AnimatedNumberProps) {
  const prefersReduced = useReducedMotion()
  const motionVal = useMotionValue(value)
  const [display, setDisplay] = useState(value)

  useEffect(() => {
    if (prefersReduced) {
      motionVal.set(value)
      setDisplay(value)
      return
    }
    const controls = animate(motionVal, value, {
      duration: 0.42,
      ease: [0.23, 1, 0.32, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    })
    return () => controls.stop()
  }, [value, prefersReduced, motionVal])

  return (
    <span className={className}>
      {prefix}
      {display.toLocaleString('en-US')}
    </span>
  )
}
