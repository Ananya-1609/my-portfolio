import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

function AnimatedCounter({ value, suffix }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.7 })

  useEffect(() => {
    if (!isInView) return

    const duration = 1200
    const frameRate = 1000 / 60
    const totalFrames = Math.round(duration / frameRate)
    let frame = 0

    const timer = setInterval(() => {
      frame += 1
      const progress = frame / totalFrames
      const easedProgress = 1 - Math.pow(1 - progress, 3)
      const nextValue = Math.round(value * easedProgress)

      setCount(nextValue)

      if (frame >= totalFrames) {
        setCount(value)
        clearInterval(timer)
      }
    }, frameRate)

    return () => clearInterval(timer)
  }, [isInView, value])

  return (
    <motion.p
      ref={ref}
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      className="text-3xl font-bold text-slate-50 md:text-4xl"
    >
      {count}
      {suffix}
    </motion.p>
  )
}

export default AnimatedCounter
