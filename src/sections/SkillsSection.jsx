import { FaBrain, FaCode, FaDatabase, FaGlobe, FaShieldAlt } from 'react-icons/fa'
import OrbitSkillSystem from '../components/OrbitSkillSystem'
import SceneSection from '../components/SceneSection'
import SectionHeading from '../components/SectionHeading'
import SkillCategoryCard from '../components/SkillCategoryCard'
import { skills } from '../assets/portfolioData'

const iconsByCategory = {
  Programming: FaCode,
  Web: FaGlobe,
  'AI/ML': FaBrain,
  Databases: FaDatabase,
  Cybersecurity: FaShieldAlt,
}

function SkillsSection() {
  return (
    <SceneSection id="skills" className="section-wrapper">
      <SectionHeading
        eyebrow="Skills"
        title="Cross-Domain Technical Stack"
        description="A blend of software engineering, ML development, and security-focused fundamentals."
      />

      <OrbitSkillSystem />

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {skills.map((group, index) => (
          <SkillCategoryCard
            key={group.category}
            icon={iconsByCategory[group.category]}
            category={group.category}
            items={group.items}
            index={index}
          />
        ))}
      </div>
    </SceneSection>
  )
}

export default SkillsSection
