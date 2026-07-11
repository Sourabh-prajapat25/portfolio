export interface TimelineItem {
  id: string
  date: string
  title: string
  organization: string
  description: string
  icon: 'graduation' | 'code' | 'brain' | 'users' | 'rocket' | 'target'
  isFuture?: boolean
}

export const timeline: TimelineItem[] = [
  {
    id: 'btech',
    date: '2022',
    title: 'Started B.Tech in Computer Science',
    organization: 'Engineering College, Indore',
    description: 'Began my journey into computer science engineering, diving deep into programming fundamentals, data structures, and algorithms.',
    icon: 'graduation',
  },
  {
    id: 'quizania',
    date: '2023',
    title: 'Built Quizania',
    organization: 'Personal Project',
    description: 'Designed and shipped a full-stack quiz platform, my first taste of building an end-to-end product from scratch.',
    icon: 'code',
  },
  {
    id: 'ai-internship',
    date: '2024',
    title: 'AI/ML Intern',
    organization: 'Edunet Foundation',
    description: 'Worked on real-world machine learning problems, building models and pipelines under industry mentorship.',
    icon: 'brain',
  },
  {
    id: 'gdsc',
    date: '2024',
    title: 'Web Developer',
    organization: 'GDSC (Google Developer Student Clubs)',
    description: 'Led web development initiatives and mentored peers, growing a thriving developer community on campus.',
    icon: 'users',
  },
  {
    id: 'react-internship',
    date: '2025',
    title: 'React Developer Intern',
    organization: 'Zetpeak',
    description: 'Built production-grade React applications, collaborating with cross-functional teams to ship features fast.',
    icon: 'rocket',
  },
  {
    id: 'future',
    date: 'Next',
    title: 'What comes next?',
    organization: 'Open to Opportunities',
    description: "Looking for a full-time SDE role or internship where I can build impactful products at scale.",
    icon: 'target',
    isFuture: true,
  },
]
