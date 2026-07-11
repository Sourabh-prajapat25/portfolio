export interface Experience {
  id: string
  company: string
  role: string
  duration: string
  location: string
  type: string
  responsibilities: string[]
  skills: string[]
  logo?: string
}

export const experience: Experience[] = [
  {
    id: 'zetpeak',
    company: 'Zetpeak',
    role: 'React Developer Intern',
    duration: 'Jan 2025 – Present',
    location: 'Remote',
    type: 'Internship',
    responsibilities: [
      'Developed and maintained reusable React components for a production-grade web application.',
      'Collaborated with designers and backend engineers to ship pixel-perfect, performant UI features.',
      'Optimized rendering performance and reduced bundle size through code-splitting and lazy loading.',
      'Participated in code reviews and agile sprint planning to continuously improve team velocity.',
    ],
    skills: ['React', 'TypeScript', 'Tailwind CSS', 'Git', 'REST APIs'],
  },
  {
    id: 'gdsc',
    company: 'GDSC (Google Developer Student Clubs)',
    role: 'Web Developer',
    duration: '2024 – 2025',
    location: 'Indore, India',
    type: 'Community',
    responsibilities: [
      'Built and maintained the club\'s web platform used by 500+ student members.',
      'Organized and conducted web development workshops for peers and juniors.',
      'Led a team of contributors to plan and execute technical events and hackathons.',
    ],
    skills: ['React', 'Next.js', 'Firebase', 'Node.js', 'Leadership'],
  },
  {
    id: 'edunet',
    company: 'Edunet Foundation',
    role: 'AI/ML Intern',
    duration: '2024',
    location: 'Remote',
    type: 'Internship',
    responsibilities: [
      'Built and trained machine learning models for real-world classification and prediction tasks.',
      'Worked with NLP pipelines including text preprocessing, embeddings and evaluation.',
      'Presented findings and model performance metrics to mentors and stakeholders.',
    ],
    skills: ['Python', 'Machine Learning', 'NLP', 'Pandas', 'Scikit-learn'],
  },
]
