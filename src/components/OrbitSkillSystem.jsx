import { motion } from 'framer-motion'
import { FaBrain, FaCode, FaDatabase, FaGlobe, FaShieldAlt } from 'react-icons/fa'

const orbitItems = [
  { label: 'Programming', icon: FaCode, color: 'text-cyan-300', radius: 130, delay: 0 },
  { label: 'Web', icon: FaGlobe, color: 'text-blue-300', radius: 170, delay: 0.2 },
  { label: 'AI/ML', icon: FaBrain, color: 'text-fuchsia-300', radius: 210, delay: 0.4 },
  { label: 'Databases', icon: FaDatabase, color: 'text-violet-300', radius: 250, delay: 0.6 },
  { label: 'Cybersecurity', icon: FaShieldAlt, color: 'text-emerald-300', radius: 290, delay: 0.8 },
]

function OrbitSkillSystem() {
  return (
    <div className="relative mb-10 hidden h-72 items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-slate-950/35 md:flex">
      <div className="absolute h-20 w-20 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 blur-xl" />
      <div className="absolute rounded-full border border-cyan-300/30 bg-slate-950/80 px-4 py-2 text-xs uppercase tracking-[0.24em] text-cyan-200">
        Skill Core
      </div>

      {orbitItems.map((item) => {
        const Icon = item.icon

        return (
          <motion.div
            key={item.label}
            animate={{ rotate: 360 }}
            transition={{ duration: 16 + item.delay * 6, repeat: Infinity, ease: 'linear' }}
            className="absolute"
            style={{ width: `${item.radius}px`, height: `${item.radius}px` }}
          >
            <motion.div whileHover={{ scale: 1.12 }} className="absolute left-1/2 top-0 -translate-x-1/2">
              <div className="group rounded-full border border-white/20 bg-slate-900/80 p-3">
                <Icon className={item.color} size={18} />
                <div className="pointer-events-none absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/20 bg-slate-900/90 px-2 py-1 text-[10px] text-slate-200 opacity-0 transition group-hover:opacity-100">
                  {item.label}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )
      })}
    </div>
  )
}

export default OrbitSkillSystem
