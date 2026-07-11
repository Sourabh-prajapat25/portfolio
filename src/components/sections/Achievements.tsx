import { Trophy, Star, Award, Medal, Target } from 'lucide-react'
import { achievements } from '@/data/achievements'
import SectionHeading from '@/components/ui/SectionHeading'
import FadeIn from '@/components/ui/FadeIn'

const iconMap = {
  trophy: Trophy,
  star: Star,
  award: Award,
  medal: Medal,
  target: Target,
}

export default function Achievements() {
  return (
    <section id="achievements" className="relative section-padding">
      <div className="container-custom">
        <SectionHeading eyebrow="Achievements" title="Milestones along the way" />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((a, i) => {
            const Icon = iconMap[a.icon]
            return (
              <FadeIn key={a.id} delay={i * 0.08}>
                <div className="glass rounded-2xl p-6 h-full hover:border-accent/30 transition-colors group">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Icon size={20} className="text-accent" />
                  </div>
                  <h3 className="font-heading font-semibold mb-2">{a.title}</h3>
                  <p className="text-sm text-muted leading-relaxed mb-3">{a.description}</p>
                  <span className="text-xs text-muted font-code">{a.date}</span>
                </div>
              </FadeIn>
            )
          })}
        </div>
      </div>
    </section>
  )
}
