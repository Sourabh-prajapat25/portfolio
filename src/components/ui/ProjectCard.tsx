import { motion } from 'framer-motion'
import { Github, ExternalLink } from 'lucide-react'
import type { Project } from '@/data/projects'
import TiltCard from './TiltCard'
import FadeIn from './FadeIn'

interface ProjectCardProps {
  project: Project
  index?: number
}

const statusColors: Record<string, string> = {
  Live: 'bg-accent/10 text-accent border-accent/30',
  'In Progress': 'bg-secondary/10 text-secondary border-secondary/30',
  Completed: 'bg-primary/10 text-primary border-primary/30',
}

export default function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  return (
    <FadeIn delay={index * 0.08}>
      <TiltCard className="group glass rounded-2xl h-full flex flex-col hover:border-primary/30 transition-colors">
        <div className="relative overflow-hidden aspect-video">
          <motion.img
            src={project.image}
            alt={project.name}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.08 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent opacity-60" />
          <span
            className={`absolute top-3 right-3 text-xs px-3 py-1 rounded-full border font-code ${statusColors[project.status]}`}
          >
            {project.status}
          </span>
        </div>

        <div className="p-6 flex flex-col flex-1">
          <div className="flex items-start justify-between mb-2">
            <h3 className="text-lg font-bold font-heading">{project.name}</h3>
            <span className="text-xs text-muted font-code">{project.year}</span>
          </div>
          <p className="text-sm text-muted mb-4 flex-1 leading-relaxed">{project.description}</p>

          <div className="flex flex-wrap gap-2 mb-5">
            {project.techStack.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="text-xs px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-muted font-code"
              >
                {tech}
              </span>
            ))}
            {project.techStack.length > 4 && (
              <span className="text-xs px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-muted font-code">
                +{project.techStack.length - 4}
              </span>
            )}
          </div>

          <div className="flex items-center gap-4 pt-4 border-t border-white/5">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-muted hover:text-white transition-colors"
            >
              <Github size={16} /> Code
            </a>
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-muted hover:text-white transition-colors"
              >
                <ExternalLink size={16} /> Live
              </a>
            )}
          </div>
        </div>
      </TiltCard>
    </FadeIn>
  )
}
