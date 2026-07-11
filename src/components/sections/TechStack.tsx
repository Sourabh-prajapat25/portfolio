import { techMarquee } from '@/data/skills'
import Marquee from '@/components/ui/Marquee'
import SectionHeading from '@/components/ui/SectionHeading'

export default function TechStack() {
  const half = Math.ceil(techMarquee.length / 2)
  const row1 = techMarquee.slice(0, half)
  const row2 = techMarquee.slice(half)

  return (
    <section id="technologies" className="relative section-padding overflow-hidden">
      <div className="container-custom mb-10">
        <SectionHeading eyebrow="Tech Stack" title="Tools of the trade" />
      </div>

      <div className="space-y-6">
        <Marquee>
          <div className="flex gap-4 pr-4">
            {row1.map((tech) => (
              <span key={tech} className="px-6 py-3 rounded-xl glass font-code text-sm whitespace-nowrap">
                {tech}
              </span>
            ))}
          </div>
        </Marquee>
        <Marquee reverse>
          <div className="flex gap-4 pr-4">
            {row2.map((tech) => (
              <span key={tech} className="px-6 py-3 rounded-xl glass font-code text-sm whitespace-nowrap">
                {tech}
              </span>
            ))}
          </div>
        </Marquee>
      </div>
    </section>
  )
}
