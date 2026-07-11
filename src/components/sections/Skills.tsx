import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { skillCategories } from '@/data/skills'
import SectionHeading from '@/components/ui/SectionHeading'
import FadeIn from '@/components/ui/FadeIn'
import { cn } from '@/lib/utils'

function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setInView(true)
    }, { threshold: 0.3 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <div ref={ref}>
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-sm font-medium">{name}</span>
        <span className="text-xs text-muted font-code">{level}%</span>
      </div>
      <div className="h-2 rounded-full bg-white/5 overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-primary via-secondary to-accent"
          initial={{ width: 0 }}
          animate={{ width: inView ? `${level}%` : 0 }}
          transition={{ duration: 1, delay, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  const [active, setActive] = useState(skillCategories[0].id)
  const activeCategory = skillCategories.find((c) => c.id === active) ?? skillCategories[0]

  return (
    <section id="skills" className="relative section-padding">
      <div className="container-custom">
        <SectionHeading eyebrow="Skills" title="Technologies I work with" />

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActive(cat.id)}
              className={cn(
                'px-4 py-2 rounded-full text-sm font-medium transition-colors border',
                active === cat.id
                  ? 'bg-gradient-to-r from-primary to-secondary text-white border-transparent'
                  : 'border-white/10 text-muted hover:text-white hover:border-white/30'
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <FadeIn key={active} className="max-w-2xl mx-auto glass rounded-2xl p-8">
          <div className="grid sm:grid-cols-2 gap-6">
            {activeCategory.skills.map((skill, i) => (
              <SkillBar key={skill.name} name={skill.name} level={skill.level} delay={i * 0.08} />
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
