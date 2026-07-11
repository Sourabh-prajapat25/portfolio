import { Code2, Brain, Rocket, Github } from 'lucide-react'
import { personal } from '@/data/personal'
import SectionHeading from '@/components/ui/SectionHeading'
import FadeIn from '@/components/ui/FadeIn'
import TiltCard from '@/components/ui/TiltCard'

const highlights = [
  {
    icon: Code2,
    title: 'Full Stack Development',
    description: 'Building responsive, performant web applications with React, Next.js and Node.js.',
  },
  {
    icon: Brain,
    title: 'AI & Machine Learning',
    description: 'Exploring NLP, RAG pipelines and LLM applications to build intelligent systems.',
  },
  {
    icon: Rocket,
    title: 'Product Mindset',
    description: 'Shipping fast, iterating on feedback, and caring deeply about user experience.',
  },
]

export default function About() {
  return (
    <section id="about" className="relative section-padding">
      <div className="container-custom">
        <SectionHeading eyebrow="About Me" title="Turning ideas into working software" />

        <div className="grid lg:grid-cols-5 gap-10 items-center">
          <FadeIn direction="right" className="lg:col-span-2">
            <TiltCard className="gradient-border glass-strong p-2 max-w-sm mx-auto">
              <div className="rounded-2xl overflow-hidden aspect-square bg-gradient-to-br from-primary/20 via-card to-secondary/10 flex items-center justify-center">
                <span className="text-7xl font-bold font-heading gradient-text">SP</span>
              </div>
            </TiltCard>
            <div className="flex justify-center gap-4 mt-6">
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-muted hover:text-white transition-colors"
              >
                <Github size={16} /> Follow on GitHub
              </a>
            </div>
          </FadeIn>

          <div className="lg:col-span-3">
            <FadeIn direction="left">
              <p className="text-muted text-base md:text-lg leading-relaxed mb-8">{personal.bio}</p>
            </FadeIn>

            <div className="grid sm:grid-cols-1 gap-4">
              {highlights.map((h, i) => (
                <FadeIn key={h.title} delay={i * 0.1} direction="left">
                  <div className="flex items-start gap-4 glass rounded-xl p-5 hover:border-primary/30 transition-colors">
                    <div className="w-11 h-11 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                      <h.icon size={20} className="text-primary" />
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold mb-1">{h.title}</h3>
                      <p className="text-sm text-muted leading-relaxed">{h.description}</p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
