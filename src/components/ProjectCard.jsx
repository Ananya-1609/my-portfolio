import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaArrowUpRightFromSquare, FaGithub } from 'react-icons/fa6'
import Tilt from 'react-parallax-tilt'

function ProjectCard({ project, index, onOpen }) {
  const [tiltStyle, setTiltStyle] = useState({})

  const handlePointerMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    const rotateX = ((y / rect.height) - 0.5) * -8
    const rotateY = ((x / rect.width) - 0.5) * 8

    setTiltStyle({
      transform: `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.01, 1.01, 1.01)`,
    })
  }

  const handlePointerLeave = () => {
    setTiltStyle({
      transform: 'perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
    })
  }

  return (
    <Tilt tiltMaxAngleX={9} tiltMaxAngleY={9} scale={1.01} transitionSpeed={1200} gyroscope>
      <motion.article
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        whileHover={{ y: -8, scale: 1.01 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, delay: index * 0.04 }}
        className="glass-card group rounded-2xl p-6 transition-shadow duration-300 hover:shadow-[0_0_38px_rgba(167,139,250,0.28)]"
        style={tiltStyle}
        onMouseMove={handlePointerMove}
        onMouseLeave={handlePointerLeave}
      >
        <h3 className="text-xl font-semibold text-slate-50">{project.title}</h3>
        <p className="mt-3 text-sm leading-7 text-slate-300">{project.description}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <span
              key={item}
              className="rounded-full border border-cyan-300/20 bg-slate-900/55 px-3 py-1 text-xs text-cyan-200"
            >
              {item}
            </span>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-3 opacity-100 transition md:opacity-0 md:group-hover:opacity-100">
          <a
            href={project.github}
            className="inline-flex items-center gap-2 rounded-full border border-cyan-300/35 bg-slate-900/55 px-4 py-2 text-xs font-semibold text-cyan-200 transition hover:border-cyan-200 hover:text-cyan-100"
          >
            <FaGithub />
            View Code
          </a>
          <a
            href={project.demo}
            className="inline-flex items-center gap-2 rounded-full border border-violet-300/35 bg-slate-900/55 px-4 py-2 text-xs font-semibold text-violet-200 transition hover:border-violet-200 hover:text-violet-100"
          >
            <FaArrowUpRightFromSquare />
            Live Demo
          </a>
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="inline-flex items-center gap-2 rounded-full border border-fuchsia-300/35 bg-slate-900/55 px-4 py-2 text-xs font-semibold text-fuchsia-200 transition hover:border-fuchsia-200 hover:text-fuchsia-100"
          >
            System View
          </button>
        </div>
      </motion.article>
    </Tilt>
  )
}

export default ProjectCard
