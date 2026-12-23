import { PersonalInfo, Skill, Experience, Project, Education } from '@/types'

export const personalInfo: PersonalInfo = {
  name: 'Umama Noor',
  title: 'UI/UX Designer',
  location: 'Gulberg Green, Islamabad, Pakistan',
  email: 'umamaali308@gmail.com',
  phone: '+92 342 9631035',
  behance: 'https://behance.net/umamanoor80',
  linkedin: 'https://linkedin.com/in/umama-designer',
  github: 'https://github.com/Umama-Noor',
  summary:
    "UI/UX Designer with 3+ years of experience crafting user-friendly websites and apps across Metaverse, agriculture, real estate, healthcare, and telecommunications. I turn complex ideas into intuitive, delightful experiences using Figma, Adobe XD, and a deep understanding of user research, design systems, and visual storytelling. I collaborate closely with developers and stakeholders to ensure designs are pixel-perfect, scalable, and centered around real user needs.",
}

export const skills: Skill[] = [
  // Design Tools
  { name: 'Figma', icon: '/logos/figma.svg', category: 'tools' },
  { name: 'Adobe XD', icon: '/logos/adobexd.svg', category: 'tools' },
  { name: 'Illustrator', icon: '/logos/illustrator.svg', category: 'tools' },
  { name: 'Photoshop', icon: '/logos/photoshop.svg', category: 'tools' },
  { name: 'After Effects', icon: '/logos/aftereffects.svg', category: 'tools' },
  { name: 'Sketch', icon: '/logos/sketch.svg', category: 'tools' },
  { name: 'Framer', icon: '/logos/framer.svg', category: 'tools' },
  { name: 'Miro', icon: '/logos/miro.svg', category: 'tools' },
  // Expertise
  { name: 'Wireframing', icon: '/logos/wireframe.svg', category: 'expertise' },
  { name: 'Prototyping', icon: '/logos/prototype.svg', category: 'expertise' },
  { name: 'Design Systems', icon: '/logos/designsystem.svg', category: 'expertise' },
  { name: 'User Flows', icon: '/logos/userflow.svg', category: 'expertise' },
  // Research
  { name: 'UX Research', icon: '/logos/research.svg', category: 'research' },
  { name: 'Usability Testing', icon: '/logos/research.svg', category: 'research' },
  // Craft
  { name: 'Typography', icon: '/logos/typography.svg', category: 'craft' },
  { name: 'Iconography', icon: '/logos/iconography.svg', category: 'craft' },
]

export const experiences: Experience[] = [
  {
    title: 'UI/UX Designer',
    company: 'Metavystic',
    period: 'July 2025 – Present',
    type: 'fulltime',
    description: [
      'Design intuitive interfaces for web, mobile, and GIS-powered apps across Metaverse, agriculture, telecom, real estate, and healthcare.',
      'Translate complex geospatial analysis and web mapping concepts into user-friendly flows and interactive prototypes.',
      'Develop design systems, branding assets, and visual guidelines aligned with the company’s UI/UX, web GIS, and virtual environment offerings.',
    ],
  },
  {
    title: 'Jr. UI/UX Designer',
    company: 'ItecExperts Pvt Ltd',
    period: 'March 2024 – June 2025',
    type: 'fulltime',
    description: [
      'Designed and refined mobile apps, eCommerce platforms, and web applications for global, brand-centric clients.',
      'Led CRM redesigns for international clients, improving usability and streamlining workflows through user-centered design.',
      'Applied advanced auto-layout, variables, and design systems to ensure consistency, scalability, and faster delivery.',
    ],
  },
  {
    title: 'UI/UX Designer Intern',
    company: 'Nextalytic',
    period: 'Sep 2023 – Nov 2023',
    type: 'internship',
    description: [
      'Assisted in designing mobile apps, web platforms, and SaaS interfaces for healthcare, real estate, retail, and tech.',
      'Created custom icons and graphical assets ensuring clarity, brand-consistency, and visual harmony across products.',
      'Collaborated with senior designers across discovery, planning, testing, and refinement of UI/UX deliverables.',
    ],
  },
  {
    title: 'Web Development Intern',
    company: 'Oasis Infobyte',
    period: 'June 2023 – Aug 2023',
    type: 'internship',
    description: [
      'Built responsive websites and landing pages in HTML, CSS, and JavaScript, managed on GitHub.',
      'Worked remotely alongside university studies.',
    ],
  },
]

export const projects: Project[] = [
  {
    title: 'VisionFrame AI',
    company: 'Metavystic',
    period: '2025',
    liveUrl: 'https://www.behance.net/gallery/220026177/VisionFrame-AI-(UIUX-Case-Study)',
    description: [
      'Designed a sleek and fully responsive website to showcase the 21.5″ VisionFrame — an AI-powered digital frame with touch and voice control.',
      'Handled UI/UX direction, product highlights, and integration of an interactive demo to communicate the device experience.',
      'Established visual language, typography, and motion cues that reflect the premium, AI-first nature of the product.',
    ],
    technologies: ['Figma', 'Prototyping', 'Responsive Design', 'Visual Design'],
  },
  {
    title: 'Nextalytic Website',
    company: 'Nextalytic',
    period: '2024',
    liveUrl: 'https://www.behance.net/gallery/233283549/Tech-Agency-Complete-Web-Design',
    description: [
      'Designed a clean and responsive website to showcase the company’s digital services and capabilities.',
      'Led the UI/UX direction, organized content architecture, and crafted a strong visual identity.',
      'Boosted brand presence and user engagement with a modern, scalable design system.',
    ],
    technologies: ['Figma', 'Brand Identity', 'Design System', 'Web Design'],
  },
  {
    title: 'Premier Vehicle App',
    company: 'ItecExperts',
    period: '2024',
    liveUrl: 'https://www.behance.net/gallery/248889275/Premier-Vehicle-App-and-Website',
    description: [
      'Designed a dashboard and a fully responsive website for buying and selling cars.',
      'Led direct client communication, wireframing, and end-to-end design system implementation.',
      'Crafted intuitive flows for listings, search, and admin management with a focus on conversion.',
    ],
    technologies: ['Figma', 'Dashboard UX', 'Wireframing', 'Design System'],
  },
  {
    title: 'LifeMatch',
    company: 'ItecExperts',
    period: '2024',
    liveUrl: 'https://www.behance.net/gallery/248890023/LifeMatch-Real-Estate-Discovery-Workflow-App',
    description: [
      'Designed a property platform with map-based search so users can explore listings by location.',
      'Created an 11-step listing wizard that guides owners through publishing a property with clarity and ease.',
      'Designed the admin back office for managing listings, users, and platform content.',
    ],
    technologies: ['Figma', 'Map-based UX', 'Listing Wizard', 'Admin Dashboard'],
  },
  {
    title: 'Personal Portfolio Website',
    company: 'Personal Project',
    period: '2026',
    liveUrl: 'https://umama-designer.vercel.app',
    description: [
      'Designed and built this portfolio to showcase my UI/UX work, experience, and case studies in one place.',
      'Created a dark, gradient-rich visual style with smooth motion and a fully responsive layout.',
      'Developed with Next.js, TypeScript, Tailwind CSS, and Framer Motion, and deployed on Vercel.',
    ],
    technologies: ['Next.js', 'Tailwind CSS', 'Framer Motion', 'UI Design'],
  },
]

export const education: Education = {
  degree: 'BS Computer Systems Engineering',
  institution: 'University of Engineering and Technology, Peshawar',
  year: '2024',
  location: 'Peshawar, Pakistan',
}

export const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Education', href: '#education' },
  { name: 'Contact', href: '#contact' },
]
