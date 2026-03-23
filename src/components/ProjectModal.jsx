import { AnimatePresence, motion } from 'framer-motion'
import { FaArrowUpRightFromSquare, FaXmark } from 'react-icons/fa6'

function ProjectModal({ project, onClose }) {
  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[140] flex items-center justify-center bg-black/70 p-4 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.article
            initial={{ opacity: 0, y: 26, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.3 }}
            className="glass-card w-full max-w-2xl rounded-2xl p-7"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-5 flex items-start justify-between gap-3">
              <div>
                <p className="mb-2 text-xs uppercase tracking-[0.26em] text-cyan-300">Project Detail</p>
                <h3 className="text-2xl font-bold text-slate-50">{project.title}</h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-white/15 bg-slate-900/60 p-2 text-slate-300 transition hover:border-cyan-300 hover:text-cyan-100"
                aria-label="Close modal"
              >
                <FaXmark />
              </button>
            </div>

            <p className="text-sm leading-7 text-slate-300">{project.fullDescription}</p>

            <div className="mt-6">
              <p className="mb-3 text-xs uppercase tracking-[0.22em] text-slate-400">Key Features</p>
              <div className="grid gap-2 md:grid-cols-2">
                {project.features.map((feature) => (
                  <div key={feature} className="rounded-xl border border-white/10 bg-slate-900/55 px-3 py-2 text-xs text-slate-200">
                    {feature}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <span key={item} className="rounded-full border border-cyan-300/20 bg-slate-900/70 px-3 py-1 text-xs text-cyan-200">
                  {item}
                </span>
              ))}
            </div>

            <a
              href={project.demo}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 px-5 py-2.5 text-xs font-semibold text-slate-950"
            >
              Open Demo
              <FaArrowUpRightFromSquare />
            </a>
          </motion.article>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}

export default ProjectModal
