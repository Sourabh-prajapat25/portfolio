export interface Achievement {
  id: string
  title: string
  description: string
  date: string
  icon: 'trophy' | 'star' | 'award' | 'medal' | 'target'
}

export const achievements: Achievement[] = [
  {
    id: 'leetcode-100',
    title: '100+ LeetCode Problems Solved',
    description: 'Consistently practicing data structures and algorithms to sharpen problem-solving skills.',
    date: '2025',
    icon: 'trophy',
  },
  {
    id: 'gdsc-growth',
    title: 'Grew GDSC Community to 500+ Members',
    description: 'Led initiatives that helped scale the campus developer community significantly.',
    date: '2024',
    icon: 'star',
  },
  {
    id: 'hackathon',
    title: 'Hackathon Participant & Organizer',
    description: 'Participated in and helped organize multiple hackathons, building projects under time pressure.',
    date: '2024',
    icon: 'award',
  },
  {
    id: 'internships',
    title: '2+ Industry Internships Completed',
    description: 'Gained hands-on experience across AI/ML and full-stack web development roles.',
    date: '2024-2025',
    icon: 'medal',
  },
  {
    id: 'projects-shipped',
    title: '5+ Projects Shipped',
    description: 'Built and deployed multiple full-stack and AI-powered projects from idea to production.',
    date: '2023-2025',
    icon: 'target',
  },
]
