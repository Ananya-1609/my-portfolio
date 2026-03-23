import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaEnvelope, FaGithub, FaLinkedin, FaPhone } from 'react-icons/fa'
import SceneSection from '../components/SceneSection'
import SectionHeading from '../components/SectionHeading'
import { profile } from '../assets/portfolioData'

function ContactSection() {
  const [focusedField, setFocusedField] = useState('')

  return (
    <SceneSection id="contact" className="section-wrapper pb-24">
      <SectionHeading
        eyebrow="Contact"
        title="Let’s Build Something Impactful"
        description="Open to internships, collaborations, and opportunities in AI and full-stack development."
      />

      <motion.form
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55 }}
        className="glass-card rounded-2xl p-7"
        onSubmit={(event) => event.preventDefault()}
      >
        <div className="grid gap-4 text-sm md:grid-cols-2">
          <a href={`mailto:${profile.email}`} className="flex items-center gap-3 text-slate-100">
            <FaEnvelope className="text-cyan-300" />
            {profile.email}
          </a>
          <a href={`tel:${profile.phone}`} className="flex items-center gap-3 text-slate-100">
            <FaPhone className="text-cyan-300" />
            {profile.phone}
          </a>
          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            className="md:col-span-2 flex items-center gap-3 text-slate-100"
          >
            <FaLinkedin className="text-cyan-300" />
            {profile.socials.linkedin}
          </a>
        </div>

        <div className="mt-7 grid gap-4 md:grid-cols-2">
          <label className="relative">
            <input
              type="text"
              placeholder=" "
              onFocus={() => setFocusedField('name')}
              onBlur={() => setFocusedField('')}
              className={`peer w-full rounded-xl border bg-slate-900/55 px-4 pb-2 pt-5 text-sm text-slate-100 outline-none transition ${
                focusedField === 'name'
                  ? 'border-cyan-300 shadow-[0_0_0_2px_rgba(34,211,238,0.2)]'
                  : 'border-white/15'
              }`}
            />
            <span className="pointer-events-none absolute left-4 top-3 text-xs text-slate-400 transition peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-3 peer-focus:text-xs">
              Your Name
            </span>
          </label>
          <label className="relative">
            <input
              type="email"
              placeholder=" "
              onFocus={() => setFocusedField('email')}
              onBlur={() => setFocusedField('')}
              className={`peer w-full rounded-xl border bg-slate-900/55 px-4 pb-2 pt-5 text-sm text-slate-100 outline-none transition ${
                focusedField === 'email'
                  ? 'border-cyan-300 shadow-[0_0_0_2px_rgba(34,211,238,0.2)]'
                  : 'border-white/15'
              }`}
            />
            <span className="pointer-events-none absolute left-4 top-3 text-xs text-slate-400 transition peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-3 peer-focus:text-xs">
              Your Email
            </span>
          </label>
          <label className="relative md:col-span-2">
            <textarea
              rows={4}
              placeholder=" "
              onFocus={() => setFocusedField('message')}
              onBlur={() => setFocusedField('')}
              className={`peer w-full rounded-xl border bg-slate-900/55 px-4 pb-2 pt-5 text-sm text-slate-100 outline-none transition ${
                focusedField === 'message'
                  ? 'border-cyan-300 shadow-[0_0_0_2px_rgba(34,211,238,0.2)]'
                  : 'border-white/15'
              }`}
            />
            <span className="pointer-events-none absolute left-4 top-3 text-xs text-slate-400 transition peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-3 peer-focus:text-xs">
              Tell me about your project
            </span>
          </label>
        </div>

        <button
          type="submit"
          className="mt-5 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:shadow-[0_0_25px_rgba(103,232,249,0.35)]"
        >
          Send Message
        </button>

        <div className="mt-7 flex items-center gap-4">
          <a
            href={profile.socials.linkedin}
            className="rounded-full border border-white/20 p-3 text-slate-200 transition hover:border-cyan-300 hover:text-cyan-300 hover:shadow-[0_0_22px_rgba(56,189,248,0.3)]"
            aria-label="LinkedIn"
          >
            <FaLinkedin size={18} />
          </a>
          <a
            href={profile.socials.github}
            className="rounded-full border border-white/20 p-3 text-slate-200 transition hover:border-cyan-300 hover:text-cyan-300 hover:shadow-[0_0_22px_rgba(56,189,248,0.3)]"
            aria-label="GitHub"
          >
            <FaGithub size={18} />
          </a>
        </div>
      </motion.form>
    </SceneSection>
  )
}

export default ContactSection
