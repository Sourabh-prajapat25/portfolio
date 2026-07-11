import { projects } from '@/data/projects'
import SectionHeading from '@/components/ui/SectionHeading'
import ProjectCard from '@/components/ui/ProjectCard'
import MagneticButton from '@/components/ui/MagneticButton'
import { scrollToId } from '@/lib/utils'

export default function FeaturedProjects() {
  const featured = projects.filter((p) => p.featured)

  return (
    <section id="projects" className="relative section-padding">
      <div className="container-custom">
        <SectionHeading eyebrow="Featured Work" title="Projects I'm proud of" description="A selection of projects spanning full-stack web apps and AI-powered tools." />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>

        <div className="text-center mt-12">
          <MagneticButton variant="secondary" onClick={() => scrollToId('all-projects')}>
            View All Projects
          </MagneticButton>
        </div>
      </div>
    </section>
  )
}
