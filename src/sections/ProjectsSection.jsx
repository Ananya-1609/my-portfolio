import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import ProjectModal from '../components/ProjectModal'
import SceneSection from '../components/SceneSection'
import SectionHeading from '../components/SectionHeading'
import ProjectCard from '../components/ProjectCard'
import { projectFilters, projects } from '../assets/portfolioData'

function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [activeProject, setActiveProject] = useState(null)

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return projects
    return projects.filter((project) => project.category === activeFilter)
  }, [activeFilter])

  return (
    <SceneSection id="projects" className="section-wrapper">
      <SectionHeading
        eyebrow="Projects"
        title="Selected Build Portfolio"
        description="A collection of AI, full-stack, and automation projects designed to solve practical problems."
      />

      <div className="mb-7 flex flex-wrap gap-3">
        {projectFilters.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => setActiveFilter(filter)}
            className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition ${
              activeFilter === filter
                ? 'bg-gradient-to-r from-cyan-400 to-violet-500 text-slate-950 shadow-[0_0_20px_rgba(56,189,248,0.32)]'
                : 'border border-white/15 bg-slate-900/50 text-slate-300 hover:border-cyan-300/60 hover:text-cyan-200'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.title}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
            >
              <ProjectCard project={project} index={index} onOpen={setActiveProject} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </SceneSection>
  )
}

export default ProjectsSection
