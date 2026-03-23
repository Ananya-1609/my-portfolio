import { motion } from 'framer-motion'

function SkillCategoryCard({ icon: Icon, category, items, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      whileHover={{ y: -5 }}
      className="glass-card rounded-2xl p-6 transition-shadow duration-300 hover:shadow-[0_0_30px_rgba(34,211,238,0.2)]"
    >
      <div className="mb-4 flex items-center gap-3">
        <span className="rounded-xl bg-cyan-500/10 p-2 text-cyan-300">
          <Icon size={20} />
        </span>
        <h3 className="text-lg font-semibold text-slate-50">{category}</h3>
      </div>

      <div className="space-y-3">
        {items.map((item) => (
          <div key={item.name}>
            <div className="mb-1 flex items-center justify-between">
              <span className="text-xs text-slate-200">{item.name}</span>
              <span className="text-xs text-cyan-200">{item.level}%</span>
            </div>
            <div className="h-2 rounded-full bg-slate-900/70">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${item.level}%` }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.8, delay: 0.05 * index }}
                className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400"
              />
            </div>
          </div>
        ))}
      </div>
    </motion.article>
  )
}

export default SkillCategoryCard
