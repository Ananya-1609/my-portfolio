import { motion } from 'framer-motion'
import SceneSection from '../components/SceneSection'
import SectionHeading from '../components/SectionHeading'
import AnimatedCounter from '../components/AnimatedCounter'
import { stats } from '../assets/portfolioData'

function StatsSection() {
  return (
    <SceneSection id="stats" className="section-wrapper pt-8">
      <SectionHeading
        eyebrow="Impact"
        title="Experience Snapshot"
        description="Metrics that summarize practical project depth and continuous growth."
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((item, index) => (
          <motion.article
            key={item.label}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
            whileHover={{ y: -4 }}
            className="glass-card rounded-2xl p-6"
          >
            <AnimatedCounter value={item.value} suffix={item.suffix} />
            <p className="mt-3 text-sm text-slate-300">{item.label}</p>
          </motion.article>
        ))}
      </div>
    </SceneSection>
  )
}

export default StatsSection
