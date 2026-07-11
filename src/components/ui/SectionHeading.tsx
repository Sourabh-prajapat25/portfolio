import FadeIn from './FadeIn'
import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  eyebrow?: string
  title: string
  description?: string
  align?: 'left' | 'center'
}

export default function SectionHeading({ eyebrow, title, description, align = 'center' }: SectionHeadingProps) {
  return (
    <div className={cn('mb-12 md:mb-16', align === 'center' ? 'text-center mx-auto max-w-2xl' : 'text-left')}>
      {eyebrow && (
        <FadeIn>
          <span className="inline-block mb-3 px-4 py-1.5 rounded-full text-xs font-code uppercase tracking-widest text-secondary border border-secondary/30 bg-secondary/5">
            {eyebrow}
          </span>
        </FadeIn>
      )}
      <FadeIn delay={0.1}>
        <h2 className="text-3xl md:text-5xl font-bold font-heading mb-4">{title}</h2>
      </FadeIn>
      {description && (
        <FadeIn delay={0.2}>
          <p className="text-muted text-base md:text-lg leading-relaxed">{description}</p>
        </FadeIn>
      )}
    </div>
  )
}
