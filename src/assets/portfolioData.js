export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Internships', href: '#internships' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
]

export const profile = {
  name: 'Suguri Sai Ananya',
  title: 'AI & Full-Stack Developer',
  headlineRoles: ['AI Developer', 'Full-Stack Engineer', 'Problem Solver'],
  miniBio:
    'Computer Science student at Anurag University with hands-on experience in AI systems, full-stack apps, and real-world projects.',
  about:
    'I am a motivated Computer Science Engineering student with strong skills in AI, full-stack development, and cybersecurity. I have experience building scalable applications, AI-driven systems, and automation tools. I am passionate about solving real-world problems using technology and continuously learning new skills.',
  highlights: ['B.Tech CSE (3rd Year)', 'CGPA: 8.28', 'Languages: Telugu, Hindi, English'],
  email: 'saiananya1609@gmail.com',
  phone: '+91 7780420796',
  socials: {
    github: '#',
    linkedin: 'https://www.linkedin.com/in/suguri-sai-ananya-b5184226a/',
    x: '#',
  },
}

export const skills = [
  {
    category: 'Programming',
    items: [
      { name: 'Python', level: 90 },
      { name: 'Java', level: 82 },
      { name: 'C++', level: 78 },
      { name: 'JavaScript', level: 88 },
    ],
  },
  {
    category: 'Web',
    items: [
      { name: 'HTML', level: 92 },
      { name: 'CSS', level: 88 },
      { name: 'React', level: 90 },
      { name: 'Flask', level: 80 },
      { name: 'Bootstrap', level: 84 },
    ],
  },
  {
    category: 'AI/ML',
    items: [
      { name: 'Scikit-learn', level: 86 },
      { name: 'OpenCV', level: 85 },
      { name: 'Model Training', level: 87 },
    ],
  },
  {
    category: 'Databases',
    items: [
      { name: 'MongoDB', level: 84 },
      { name: 'MySQL', level: 82 },
      { name: 'PostgreSQL', level: 80 },
    ],
  },
  {
    category: 'Cybersecurity',
    items: [
      { name: 'Cryptography', level: 78 },
      { name: 'Steganography', level: 76 },
    ],
  },
]

export const projects = [
  {
    title: 'AI Dual-Screen Air Canvas',
    description: 'Interactive drawing system powered by OpenCV hand tracking and AI-based recognition.',
    fullDescription:
      'A gesture-first creation interface that lets users draw in mid-air across dual screens while AI recognizes intent and shapes in real time.',
    features: ['Hand-tracking gestures', 'Dual-screen sync', 'Recognition-assisted drawing'],
    stack: ['OpenCV', 'Computer Vision', 'AI Recognition'],
    category: 'AI',
    github: '#',
    demo: '#',
  },
  {
    title: 'FarmBasket',
    description: 'Full-stack e-commerce platform focused on clean UX and scalable catalog workflows.',
    fullDescription:
      'A modular e-commerce system with category intelligence, smooth checkout, and admin-ready workflows tailored for local produce distribution.',
    features: ['Responsive catalog', 'Secure checkout', 'Inventory-driven backend'],
    stack: ['React', 'Node.js', 'MongoDB'],
    category: 'Web',
    github: '#',
    demo: '#',
  },
  {
    title: 'Fraud Detection System',
    description: 'Machine learning solution to detect suspicious and anomalous transaction patterns.',
    fullDescription:
      'A machine-learning pipeline that identifies fraud risk in transaction flows with explainable signals for confidence-aware decisions.',
    features: ['Anomaly scoring', 'Feature-engineered models', 'Fraud risk dashboard'],
    stack: ['Python', 'Scikit-learn', 'Pandas'],
    category: 'ML',
    github: '#',
    demo: '#',
  },
  {
    title: 'HealthSphere',
    description: 'Health and wellness platform combining personalized guidance and user insights.',
    fullDescription:
      'A wellness ecosystem that unifies guidance plans, progress tracking, and user-centric recommendations through a clean digital experience.',
    features: ['Personalized plans', 'Progress analytics', 'Cross-device experience'],
    stack: ['React', 'Flask', 'PostgreSQL'],
    category: 'Web',
    github: '#',
    demo: '#',
  },
  {
    title: 'AI Curriculum Generator',
    description: 'Generates structured learning roadmaps and course paths using LLM-based planning.',
    fullDescription:
      'An LLM-powered roadmap engine that builds adaptive learning journeys from current skill level to target role outcomes.',
    features: ['Role-based tracks', 'Adaptive roadmaps', 'Resource recommendations'],
    stack: ['LLMs', 'Prompt Engineering', 'Automation'],
    category: 'AI',
    github: '#',
    demo: '#',
  },
  {
    title: 'Multimodal RAG System',
    description: 'Retrieval-augmented generation pipeline using IBM Granite for multimodal context.',
    fullDescription:
      'A multimodal retrieval platform combining text and contextual signals to produce grounded responses with IBM Granite models.',
    features: ['Vector retrieval', 'Multimodal context fusion', 'Grounded generation'],
    stack: ['IBM Granite', 'RAG', 'Vector Search'],
    category: 'AI',
    github: '#',
    demo: '#',
  },
  {
    title: 'Resume Analyzer',
    description: 'AI-driven resume evaluator with skill gap insights and improvement suggestions.',
    fullDescription:
      'An AI resume intelligence assistant that scores profile quality, identifies missing competencies, and recommends role-specific improvements.',
    features: ['Skill gap analysis', 'ATS-oriented review', 'Improvement suggestions'],
    stack: ['NLP', 'React', 'Flask'],
    category: 'ML',
    github: '#',
    demo: '#',
  },
  {
    title: 'n8n Automation System',
    description: 'Automation pipeline for job discovery, filtering, and application workflows.',
    fullDescription:
      'An end-to-end automation workflow that discovers opportunities, evaluates fit criteria, and triggers semi-automated application pipelines.',
    features: ['Automated sourcing', 'Rule-based filtering', 'Workflow orchestration'],
    stack: ['n8n', 'APIs', 'Workflow Automation'],
    category: 'Web',
    github: '#',
    demo: '#',
  },
]

export const internships = [
  {
    role: 'Industrial Trainee',
    company: 'Vindhya E-InfoTech Pvt. Ltd.',
    duration: '2024',
    skills: ['Project Delivery', 'Team Collaboration', 'Practical Development'],
  },
  {
    role: 'Website Development Intern',
    company: 'Robokwik / EISystems',
    duration: '2024',
    skills: ['Frontend Architecture', 'Responsive UI', 'Client-Focused Delivery'],
  },
  {
    role: 'ServiceNow Intern',
    company: 'ServiceNow Program',
    duration: '2025',
    skills: ['Workflow Automation', 'Platform Fundamentals', 'Problem Solving'],
  },
  {
    role: 'SkillBuild Intern',
    company: 'IBM SkillBuild',
    duration: '2025',
    skills: ['AI Concepts', 'Cloud Fundamentals', 'Technical Communication'],
  },
]

export const certifications = [
  { title: 'Google Cloud Certifications', issuer: 'Google', year: '2025' },
  { title: 'MongoDB Certifications', issuer: 'MongoDB', year: '2025' },
  { title: 'Cisco Certifications', issuer: 'Cisco', year: '2024' },
  { title: 'IBM SkillBuild Credentials', issuer: 'IBM', year: '2025' },
]

export const stats = [
  { label: 'Projects Completed', value: 8, suffix: '+' },
  { label: 'Internships', value: 4, suffix: '' },
  { label: 'Certifications', value: 10, suffix: '+' },
  { label: 'Skills', value: 15, suffix: '+' },
]

export const projectFilters = ['All', 'AI', 'Web', 'ML']
