import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaXTwitter } from 'react-icons/fa6'
import SceneSection from '../components/SceneSection'
import { profile } from '../assets/portfolioData'

const typeSpeed = 80
const eraseSpeed = 40
const pauseTime = 1200

function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [text, setText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const current = profile.headlineRoles[roleIndex]

    const timer = setTimeout(
      () => {
        if (!isDeleting && text.length < current.length) {
          setText(current.slice(0, text.length + 1))
          return
        }

        if (!isDeleting && text.length === current.length) {
          setIsDeleting(true)
          return
        }

        if (isDeleting && text.length > 0) {
          setText(current.slice(0, text.length - 1))
          return
        }

        if (isDeleting && text.length === 0) {
          setIsDeleting(false)
          setRoleIndex((prev) => (prev + 1) % profile.headlineRoles.length)
        }
      },
      !isDeleting && text.length === current.length
        ? pauseTime
        : isDeleting
          ? eraseSpeed
          : typeSpeed,
    )

    return () => clearTimeout(timer)
  }, [isDeleting, roleIndex, text])

  return (
    <SceneSection id="home" className="section-wrapper relative flex min-h-[90vh] flex-col justify-center pt-24 md:pt-28">
      <div className="pointer-events-none absolute -top-20 right-0 hidden h-48 w-48 rounded-full bg-fuchsia-500/15 blur-3xl md:block" />
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute right-8 top-40 hidden rounded-full border border-cyan-300/30 bg-cyan-400/10 px-4 py-2 text-xs text-cyan-200 lg:block"
      >
        AI Systems
      </motion.div>
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute bottom-20 right-20 hidden rounded-full border border-fuchsia-300/30 bg-fuchsia-400/10 px-4 py-2 text-xs text-fuchsia-200 lg:block"
      >
        Full-Stack Apps
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-5 text-xs uppercase tracking-[0.4em] text-cyan-300"
      >
        Portfolio 2026
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75 }}
        className="text-gradient max-w-5xl text-4xl font-bold leading-tight md:text-7xl"
      >
        {profile.name}
      </motion.h1>

      <motion.h2
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.2 }}
        className="mt-5 min-h-10 text-xl text-slate-100 md:min-h-12 md:text-3xl"
      >
        {text}
        <span className="ml-1 inline-block h-7 w-[2px] animate-pulse bg-cyan-300 align-middle" />
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.3 }}
        className="mt-6 max-w-3xl text-sm leading-7 text-slate-300 md:text-base"
      >
        Building AI-native products, full-stack platforms, and practical automation systems with speed and precision.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.45 }}
        className="mt-10 flex flex-wrap gap-4"
      >
        <a
          href="#projects"
          className="rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:shadow-[0_0_28px_rgba(59,130,246,0.45)]"
        >
          Explore Work
        </a>
        <a
          href="#contact"
          className="rounded-full border border-cyan-300/40 bg-slate-900/50 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-cyan-200 hover:text-cyan-200"
        >
          Contact
        </a>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.58 }}
        className="mt-8 flex items-center gap-4"
      >
        <a
          href={profile.socials.linkedin}
          className="group rounded-full border border-white/15 bg-slate-900/45 p-3 text-slate-300 transition hover:border-cyan-300/60 hover:text-cyan-200 hover:shadow-[0_0_22px_rgba(56,189,248,0.35)]"
          aria-label="LinkedIn"
        >
          <FaLinkedin size={18} className="transition group-hover:scale-110" />
        </a>
        <a
          href={profile.socials.github}
          className="group rounded-full border border-white/15 bg-slate-900/45 p-3 text-slate-300 transition hover:border-cyan-300/60 hover:text-cyan-200 hover:shadow-[0_0_22px_rgba(56,189,248,0.35)]"
          aria-label="GitHub"
        >
          <FaGithub size={18} className="transition group-hover:scale-110" />
        </a>
        <a
          href={profile.socials.x}
          className="group rounded-full border border-white/15 bg-slate-900/45 p-3 text-slate-300 transition hover:border-cyan-300/60 hover:text-cyan-200 hover:shadow-[0_0_22px_rgba(56,189,248,0.35)]"
          aria-label="X"
        >
          <FaXTwitter size={18} className="transition group-hover:scale-110" />
        </a>
      </motion.div>
    </SceneSection>
  )
}

export default HeroSection
