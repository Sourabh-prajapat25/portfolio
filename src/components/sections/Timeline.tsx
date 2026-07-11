import { GraduationCap, Code2, Brain, Users, Rocket, Target } from 'lucide-react'
import { timeline } from '@/data/timeline'
import SectionHeading from '@/components/ui/SectionHeading'
import FadeIn from '@/components/ui/FadeIn'
import { cn } from '@/lib/utils'

const iconMap = {
  graduation: GraduationCap,
  code: Code2,
  brain: Brain,
  users: Users,
  rocket: Rocket,
  target: Target,
}

export default function Timeline() {
  return (
    <section id="journey" className="relative section-padding">
      <div className="container-custom">
        <SectionHeading eyebrow="My Journey" title="From student to shipper" />

        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-accent md:-translate-x-1/2" />

          <div className="space-y-10">
            {timeline.map((item, i) => {
              const Icon = iconMap[item.icon]
              const isRight = i % 2 === 1
              return (
                <FadeIn key={item.id} delay={i * 0.05}>
                  <div className={cn('relative flex items-start md:items-center gap-6', 'md:justify-between')}>
                    <div
                      className={cn(
                        'hidden md:block md:w-[45%]',
                        isRight ? 'order-2 text-left' : 'order-0 text-right'
                      )}
                    >
                      <TimelineCard item={item} align={isRight ? 'left' : 'right'} />
                    </div>

                    <div className="absolute left-6 md:left-1/2 md:-translate-x-1/2 z-10">
                      <div
                        className={cn(
                          'w-12 h-12 rounded-full flex items-center justify-center border-2',
                          item.isFuture
                            ? 'bg-card border-dashed border-accent text-accent'
                            : 'bg-card border-primary text-primary'
                        )}
                      >
                        <Icon size={18} />
                      </div>
                    </div>

                    <div className="md:hidden pl-16 w-full">
                      <TimelineCard item={item} align="left" />
                    </div>
                    <div className="hidden md:block md:w-[45%] order-1" />
                  </div>
                </FadeIn>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

function TimelineCard({ item, align }: { item: (typeof timeline)[number]; align: 'left' | 'right' }) {
  return (
    <div className={cn('glass rounded-xl p-5 inline-block w-full hover:border-primary/30 transition-colors', align === 'right' && 'text-right')}>
      <span className="text-xs font-code text-secondary">{item.date}</span>
      <h3 className="font-heading font-semibold text-lg mt-1">{item.title}</h3>
      <p className="text-sm text-primary/80 mb-2">{item.organization}</p>
      <p className="text-sm text-muted leading-relaxed">{item.description}</p>
    </div>
  )
}
