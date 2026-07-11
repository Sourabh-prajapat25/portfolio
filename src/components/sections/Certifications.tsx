import { Award, Plus } from 'lucide-react'
import { certifications } from '@/data/certifications'
import SectionHeading from '@/components/ui/SectionHeading'
import FadeIn from '@/components/ui/FadeIn'
import TiltCard from '@/components/ui/TiltCard'

export default function Certifications() {
  return (
    <section id="certifications" className="relative section-padding">
      <div className="container-custom">
        <SectionHeading eyebrow="Certifications" title="Continuous learning" />

        <div className="grid md:grid-cols-3 gap-6">
          {certifications.map((cert, i) => (
            <FadeIn key={cert.id} delay={i * 0.1}>
              <TiltCard className="glass rounded-2xl p-6 h-full hover:border-secondary/30 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-secondary/10 border border-secondary/20 flex items-center justify-center mb-4">
                  <Award size={20} className="text-secondary" />
                </div>
                <h3 className="font-heading font-semibold mb-1">{cert.title}</h3>
                <p className="text-sm text-primary/80 mb-2">{cert.issuer}</p>
                <span className="text-xs text-muted font-code">{cert.date}</span>
              </TiltCard>
            </FadeIn>
          ))}

          <FadeIn delay={certifications.length * 0.1}>
            <div className="glass rounded-2xl p-6 h-full flex flex-col items-center justify-center text-center border-dashed border-2 border-white/10">
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-4">
                <Plus size={20} className="text-muted" />
              </div>
              <p className="text-sm text-muted">More certifications coming soon</p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
