import { motion } from 'framer-motion'
import { profile } from '../assets/portfolioData'
import SceneSection from '../components/SceneSection'
import SectionHeading from '../components/SectionHeading'

const aboutLines = [
  'Suguri Sai Ananya - AI & Full-Stack Developer.',
  'Computer Science student at Anurag University.',
  'Hands-on experience in AI systems and full-stack applications.',
  'Focused on building practical products for real-world impact.',
]

function AboutSection() {
  return (
    <SceneSection id="about" className="section-wrapper">
      <SectionHeading eyebrow="About" title="Engineering With Curiosity" description={profile.miniBio} />

      <div className="grid gap-6 lg:grid-cols-2">
        <article className="glass-card rounded-2xl p-6 md:p-8">
          <div className="space-y-4">
            {aboutLines.map((line, index) => (
              <motion.p
                key={line}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.45, delay: 0.08 * index }}
                className="text-sm leading-7 text-slate-200 md:text-base"
              >
                {line
                  .replace('AI', '[AI]')
                  .replace('full-stack', '[full-stack]')
                  .split(/(\[AI\]|\[full-stack\])/g)
                  .map((part) => {
                    if (part === '[AI]') {
                      return <span key={`${line}-ai`} className="font-semibold text-cyan-300">AI</span>
                    }
                    if (part === '[full-stack]') {
                      return <span key={`${line}-fs`} className="font-semibold text-violet-300">full-stack</span>
                    }
                    return part
                  })}
              </motion.p>
            ))}
          </div>
        </article>

        <div className="grid gap-4 md:grid-cols-2">
          {profile.highlights.map((item, index) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="glass-card rounded-xl px-5 py-4 text-sm font-medium text-slate-100"
            >
              {item}
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.3 }}
            className="glass-card rounded-xl px-5 py-4 text-sm font-medium text-slate-100 md:col-span-2"
          >
            {profile.about}
          </motion.div>
        </div>
      </div>
    </SceneSection>
  )
}

export default AboutSection
