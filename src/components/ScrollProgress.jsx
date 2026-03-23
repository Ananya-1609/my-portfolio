import { motion, useScroll, useSpring } from 'framer-motion'

function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 25,
    mass: 0.2,
  })

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed left-0 top-0 z-[110] h-1 w-full origin-left bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500"
    />
  )
}

export default ScrollProgress
