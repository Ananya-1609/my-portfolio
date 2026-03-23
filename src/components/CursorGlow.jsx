import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

function CursorGlow() {
  const [isInteractive, setIsInteractive] = useState(false)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const smoothX = useSpring(x, { stiffness: 180, damping: 18 })
  const smoothY = useSpring(y, { stiffness: 180, damping: 18 })
  const dotX = useSpring(x, { stiffness: 340, damping: 30 })
  const dotY = useSpring(y, { stiffness: 340, damping: 30 })
  const trail1X = useSpring(x, { stiffness: 100, damping: 24 })
  const trail1Y = useSpring(y, { stiffness: 100, damping: 24 })
  const trail2X = useSpring(x, { stiffness: 80, damping: 26 })
  const trail2Y = useSpring(y, { stiffness: 80, damping: 26 })
  const trail3X = useSpring(x, { stiffness: 65, damping: 28 })
  const trail3Y = useSpring(y, { stiffness: 65, damping: 28 })

  useEffect(() => {
    const handleMove = (event) => {
      x.set(event.clientX - 110)
      y.set(event.clientY - 110)
    }

    window.addEventListener('mousemove', handleMove)

    const selectors = 'a, button, input, textarea, [role="button"]'
    const nodes = document.querySelectorAll(selectors)

    const enter = () => setIsInteractive(true)
    const leave = () => setIsInteractive(false)

    nodes.forEach((node) => {
      node.addEventListener('mouseenter', enter)
      node.addEventListener('mouseleave', leave)
    })

    return () => {
      window.removeEventListener('mousemove', handleMove)
      nodes.forEach((node) => {
        node.removeEventListener('mouseenter', enter)
        node.removeEventListener('mouseleave', leave)
      })
    }
  }, [x, y])

  return (
    <>
      <motion.div
        style={{ translateX: smoothX, translateY: smoothY }}
        animate={{ scale: isInteractive ? 1.2 : 1 }}
        className="pointer-events-none fixed left-0 top-0 z-[89] hidden h-56 w-56 rounded-full bg-cyan-500/12 blur-3xl md:block"
      />
      <motion.div
        style={{ translateX: dotX, translateY: dotY }}
        animate={{
          width: isInteractive ? 32 : 14,
          height: isInteractive ? 32 : 14,
          backgroundColor: isInteractive ? 'rgba(244,114,182,0.85)' : 'rgba(34,211,238,0.95)',
        }}
        className="pointer-events-none fixed left-[104px] top-[104px] z-[91] hidden rounded-full mix-blend-screen md:block"
      />

      <motion.div
        style={{ translateX: trail1X, translateY: trail1Y }}
        animate={{ opacity: isInteractive ? 0.5 : 0.35 }}
        className="pointer-events-none fixed left-[108px] top-[108px] z-[90] hidden h-2.5 w-2.5 rounded-full bg-cyan-200 md:block"
      />
      <motion.div
        style={{ translateX: trail2X, translateY: trail2Y }}
        animate={{ opacity: isInteractive ? 0.4 : 0.28 }}
        className="pointer-events-none fixed left-[108px] top-[108px] z-[90] hidden h-2 w-2 rounded-full bg-cyan-200 md:block"
      />
      <motion.div
        style={{ translateX: trail3X, translateY: trail3Y }}
        animate={{ opacity: isInteractive ? 0.3 : 0.2 }}
        className="pointer-events-none fixed left-[108px] top-[108px] z-[90] hidden h-1.5 w-1.5 rounded-full bg-cyan-200 md:block"
      />
    </>
  )
}

export default CursorGlow
