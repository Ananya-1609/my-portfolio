import { motion } from 'framer-motion'
import { FaBriefcase } from 'react-icons/fa6'
import SceneSection from '../components/SceneSection'
import SectionHeading from '../components/SectionHeading'
import { internships } from '../assets/portfolioData'

function InternshipsSection() {
  return (
    <SceneSection id="internships" className="section-wrapper">
      <SectionHeading
        eyebrow="Internships"
        title="Industry Experience"
        description="Hands-on training and internships that shaped real-world development and delivery skills."
      />

      <div className="relative ml-2 space-y-5 border-l border-white/15 pl-8 md:ml-4 md:pl-10">
        {internships.map((internship, index) => (
          <motion.div
            key={`${internship.role}-${internship.company}`}
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
            className="glass-card relative rounded-xl p-5"
          >
            <span className="absolute -left-[2.28rem] top-6 hidden rounded-full border border-white/20 bg-slate-900 p-2 text-cyan-300 md:block">
              <FaBriefcase size={14} />
            </span>

            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-semibold text-slate-50 md:text-lg">{internship.role}</h3>
              <span className="rounded-full border border-white/15 bg-slate-900/60 px-3 py-1 text-xs text-slate-300">
                {internship.duration}
              </span>
            </div>

            <p className="text-sm text-cyan-200">{internship.company}</p>

            <div className="mt-4 flex flex-wrap gap-2">
              {internship.skills.map((skill) => (
                <span key={skill} className="rounded-full border border-cyan-300/20 bg-slate-900/55 px-3 py-1 text-xs text-cyan-100">
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </SceneSection>
  )
}

export default InternshipsSection
