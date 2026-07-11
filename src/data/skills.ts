export interface Skill {
  name: string
  level: number
}

export interface SkillCategory {
  id: string
  label: string
  skills: Skill[]
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    label: 'Frontend',
    skills: [
      { name: 'React', level: 92 },
      { name: 'Next.js', level: 85 },
      { name: 'Tailwind CSS', level: 90 },
      { name: 'JavaScript', level: 90 },
      { name: 'TypeScript', level: 82 },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    skills: [
      { name: 'Node.js', level: 85 },
      { name: 'Express.js', level: 85 },
      { name: 'REST APIs', level: 88 },
      { name: 'Firebase', level: 80 },
      { name: 'Supabase', level: 75 },
    ],
  },
  {
    id: 'programming',
    label: 'Programming',
    skills: [
      { name: 'Python', level: 88 },
      { name: 'JavaScript', level: 90 },
      { name: 'TypeScript', level: 82 },
      { name: 'C++', level: 75 },
      { name: 'SQL', level: 78 },
    ],
  },
  {
    id: 'ai-ml',
    label: 'AI & ML',
    skills: [
      { name: 'Machine Learning', level: 82 },
      { name: 'NLP', level: 78 },
      { name: 'RAG', level: 75 },
      { name: 'LLMs', level: 76 },
      { name: 'Scikit-learn', level: 80 },
    ],
  },
  {
    id: 'database',
    label: 'Database',
    skills: [
      { name: 'MongoDB', level: 82 },
      { name: 'Firebase', level: 80 },
      { name: 'Supabase', level: 75 },
      { name: 'SQL', level: 78 },
    ],
  },
  {
    id: 'cloud',
    label: 'Cloud & Deploy',
    skills: [
      { name: 'Vercel', level: 88 },
      { name: 'Render', level: 82 },
      { name: 'Netlify', level: 84 },
      { name: 'Cloudflare', level: 78 },
    ],
  },
  {
    id: 'tools',
    label: 'Tools',
    skills: [
      { name: 'Git', level: 90 },
      { name: 'GitHub', level: 90 },
      { name: 'VS Code', level: 92 },
      { name: 'Figma', level: 70 },
      { name: 'Postman', level: 85 },
    ],
  },
  {
    id: 'devops',
    label: 'DevOps',
    skills: [
      { name: 'Docker', level: 65 },
      { name: 'CI/CD', level: 68 },
      { name: 'Linux', level: 75 },
    ],
  },
]

export const techMarquee = [
  'React', 'Next.js', 'Node.js', 'Express.js', 'Tailwind CSS', 'JavaScript',
  'TypeScript', 'Python', 'Machine Learning', 'NLP', 'RAG', 'LLMs',
  'Git', 'GitHub', 'Firebase', 'Supabase', 'Vercel', 'Render',
]
