export interface Project {
  id: string
  name: string
  slug: string
  description: string
  longDescription: string
  features: string[]
  techStack: string[]
  category: string[]
  image: string
  github: string
  live?: string
  caseStudy?: string
  featured: boolean
  year: string
  status: 'Live' | 'In Progress' | 'Completed'
}

export const projects: Project[] = [
  {
    id: 'fairlens-ai',
    name: 'FairLens AI',
    slug: 'fairlens-ai',
    description: 'An AI-powered platform to detect bias in text and datasets using NLP & LLMs.',
    longDescription: `FairLens AI is a machine learning powered tool designed to analyze text and datasets
    for algorithmic and linguistic bias. It leverages transformer-based NLP models and a custom RAG pipeline
    to provide explainable bias scores, helping teams build fairer AI systems.`,
    features: [
      'Real-time bias detection across text inputs',
      'RAG-powered explainability engine for bias scoring',
      'Interactive dashboard with visual bias breakdowns',
      'Supports batch dataset analysis via CSV upload',
    ],
    techStack: ['React', 'Python', 'FastAPI', 'NLP', 'LLMs', 'RAG', 'Tailwind CSS'],
    category: ['AI', 'Machine Learning', 'Python'],
    image: '/static/projects/fairlens.jpg',
    github: 'https://github.com/Sourabh-prajapat25/fairlens-ai',
    live: '',
    featured: true,
    year: '2025',
    status: 'In Progress',
  },
  {
    id: 'quizania',
    name: 'Quizania',
    slug: 'quizania',
    description: 'A full-stack real-time quiz platform with live leaderboards and multiplayer rooms.',
    longDescription: `Quizania is a full-stack quiz application enabling users to create, host, and join
    live quiz rooms. It features real-time score syncing, category-based question banks, and a
    competitive leaderboard system built for classrooms and communities.`,
    features: [
      'Real-time multiplayer quiz rooms',
      'Live leaderboard with instant score updates',
      'Custom quiz creation with multiple question types',
      'Responsive design for mobile and desktop',
    ],
    techStack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Socket.io', 'Tailwind CSS'],
    category: ['React', 'Node', 'MongoDB'],
    image: '/static/projects/quizania.jpg',
    github: 'https://github.com/Sourabh-prajapat25/quizania',
    live: '',
    featured: true,
    year: '2023',
    status: 'Completed',
  },
  {
    id: 'techsphere',
    name: 'TechSphere Community',
    slug: 'techsphere',
    description: 'A community platform for developers to share projects, discuss tech, and grow together.',
    longDescription: `TechSphere is a Next.js powered community hub built for GDSC, allowing developer
    students to post updates, discuss technologies, and coordinate events — grown to 500+ active members.`,
    features: [
      'Discussion threads with markdown support',
      'Event calendar with RSVP tracking',
      'Member profile and contribution showcase',
      'Firebase auth with role-based access',
    ],
    techStack: ['Next.js', 'Firebase', 'Tailwind CSS', 'TypeScript'],
    category: ['Next.js', 'React'],
    image: '/static/projects/techsphere.jpg',
    github: 'https://github.com/Sourabh-prajapat25/techsphere',
    live: '',
    featured: true,
    year: '2024',
    status: 'Live',
  },
  {
    id: 'resume-analyzer',
    name: 'AI Resume Analyzer',
    slug: 'resume-analyzer',
    description: 'An ML tool that scores resumes against job descriptions using semantic similarity.',
    longDescription: `AI Resume Analyzer uses embedding-based semantic similarity and NLP parsing to
    score how well a resume matches a target job description, providing actionable improvement suggestions.`,
    features: [
      'PDF resume parsing and structured extraction',
      'Semantic similarity scoring against job descriptions',
      'Actionable keyword & skill gap suggestions',
    ],
    techStack: ['Python', 'NLP', 'Machine Learning', 'Streamlit'],
    category: ['AI', 'Machine Learning', 'Python'],
    image: '/static/projects/resume-analyzer.jpg',
    github: 'https://github.com/Sourabh-prajapat25/resume-analyzer',
    live: '',
    featured: false,
    year: '2024',
    status: 'Completed',
  },
  {
    id: 'devconnect',
    name: 'DevConnect',
    slug: 'devconnect',
    description: 'A social platform for developers to connect, showcase repos, and collaborate.',
    longDescription: `DevConnect integrates with the GitHub API to let developers showcase their repos,
    connect with peers based on shared tech stacks, and collaborate on open-source projects.`,
    features: [
      'GitHub OAuth login and repo showcase sync',
      'Tech-stack based developer matching',
      'Real-time chat for collaboration',
    ],
    techStack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'GitHub API'],
    category: ['React', 'Node', 'MongoDB'],
    image: '/static/projects/devconnect.jpg',
    github: 'https://github.com/Sourabh-prajapat25/devconnect',
    live: '',
    featured: false,
    year: '2024',
    status: 'Completed',
  },
  {
    id: 'portfolio-v1',
    name: 'Portfolio v1',
    slug: 'portfolio-v1',
    description: 'My first personal portfolio website — where it all began.',
    longDescription: `The very first version of my portfolio, built with vanilla HTML, CSS and JavaScript.
    A simpler design that helped me learn the fundamentals of responsive web design.`,
    features: [
      'Responsive layout with vanilla CSS',
      'Simple contact form integration',
      'Project showcase gallery',
    ],
    techStack: ['HTML', 'CSS', 'JavaScript'],
    category: ['React'],
    image: '/static/projects/portfolio.jpg',
    github: 'https://github.com/Sourabh-prajapat25/portfolio-v1',
    live: '',
    featured: false,
    year: '2023',
    status: 'Completed',
  },
]

export const projectFilters = ['All', 'React', 'Next.js', 'AI', 'Machine Learning', 'Python', 'Node', 'MongoDB']
