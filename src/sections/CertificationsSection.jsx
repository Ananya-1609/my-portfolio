import { motion } from 'framer-motion'
import { FaCertificate } from 'react-icons/fa'
import SceneSection from '../components/SceneSection'
import SectionHeading from '../components/SectionHeading'
import { certifications } from '../assets/portfolioData'

function CertificationsSection() {
  return (
    <SceneSection id="certifications" className="section-wrapper">
      <SectionHeading
        eyebrow="Certifications"
        title="Professional Learning Tracks"
        description="Cloud, database, and networking certifications that validate practical engineering knowledge."
      />

      <div className="-mx-4 overflow-x-auto px-4 pb-2 md:-mx-8 md:px-8">
        <div className="flex min-w-max gap-4">
        {certifications.map((certification, index) => (
          <motion.article
            key={`${certification.title}-${certification.issuer}`}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: index * 0.06 }}
              className="glass-card w-[290px] shrink-0 rounded-xl p-5"
          >
            <FaCertificate className="mb-3 text-cyan-300" size={22} />
              <p className="text-sm font-medium text-slate-100">{certification.title}</p>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-xs text-cyan-200">{certification.issuer}</span>
                <span className="rounded-full border border-white/15 bg-slate-900/60 px-2.5 py-1 text-xs text-slate-300">
                  {certification.year}
                </span>
              </div>
          </motion.article>
        ))}
        </div>
      </div>
    </SceneSection>
  )
}

export default CertificationsSection
