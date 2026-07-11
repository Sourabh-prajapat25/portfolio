import { Briefcase, MapPin, Calendar } from 'lucide-react'
import { experience } from '@/data/experience'
import SectionHeading from '@/components/ui/SectionHeading'
import FadeIn from '@/components/ui/FadeIn'

export default function Experience() {
  return (
    <section id="experience" className="relative section-padding">
      <div className="container-custom">
        <SectionHeading eyebrow="Work Experience" title="Where I've made an impact" />

        <div className="grid gap-6 max-w-4xl mx-auto">
          {experience.map((exp, i) => (
            <FadeIn key={exp.id} delay={i * 0.1}>
              <div className="group relative glass rounded-2xl p-6 md:p-8 hover:border-primary/30 transition-colors overflow-hidden">
                <div className="absolute -right-16 -top-16 w-48 h-48 bg-primary/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="flex flex-wrap items-start justify-between gap-4 mb-4 relative z-10">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                      <Briefcase size={20} className="text-primary" />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-lg">{exp.role}</h3>
                      <p className="text-secondary text-sm">{exp.company}</p>
                    </div>
                  </div>
                  <span className="text-xs px-3 py-1 rounded-full bg-accent/10 text-accent border border-accent/30 font-code">
                    {exp.type}
                  </span>
                </div>

                <div className="flex flex-wrap gap-4 text-xs text-muted mb-5 relative z-10">
                  <span className="flex items-center gap-1.5"><Calendar size={13} /> {exp.duration}</span>
                  <span className="flex items-center gap-1.5"><MapPin size={13} /> {exp.location}</span>
                </div>

                <ul className="space-y-2 mb-5 relative z-10">
                  {exp.responsibilities.map((r, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-muted leading-relaxed">
                      <span className="text-primary mt-1.5">▸</span>
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 relative z-10">
                  {exp.skills.map((s) => (
                    <span key={s} className="text-xs px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-muted font-code">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
