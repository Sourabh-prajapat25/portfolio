import { useState } from 'react'
import { ImageOff } from 'lucide-react'
import { personal } from '@/data/personal'
import SectionHeading from '@/components/ui/SectionHeading'
import FadeIn from '@/components/ui/FadeIn'

function ExternalStatImage({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div className={`flex flex-col items-center justify-center gap-2 text-muted py-10 ${className ?? ''}`}>
        <ImageOff size={28} />
        <p className="text-sm text-center">Live GitHub data unavailable right now</p>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setFailed(true)}
      loading="lazy"
    />
  )
}

const username = 'Sourabh-prajapat25'

export default function GithubStats() {
  return (
    <section id="github-stats" className="relative section-padding">
      <div className="container-custom">
        <SectionHeading eyebrow="GitHub Activity" title="My open source footprint" />

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <FadeIn>
            <div className="glass rounded-2xl p-4 overflow-hidden">
              <ExternalStatImage
                src={`https://github-readme-stats.vercel.app/api?username=${username}&show_icons=true&theme=dark&bg_color=0B1120&title_color=7C5CFC&icon_color=00D9FF&text_color=94A3B8&border_color=1e293b`}
                alt="GitHub Stats"
                className="w-full rounded-xl"
              />
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="glass rounded-2xl p-4 overflow-hidden">
              <ExternalStatImage
                src={`https://github-readme-stats.vercel.app/api/top-langs/?username=${username}&layout=compact&theme=dark&bg_color=0B1120&title_color=7C5CFC&text_color=94A3B8&border_color=1e293b`}
                alt="Top Languages"
                className="w-full rounded-xl"
              />
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.2}>
          <div className="glass rounded-2xl p-4 overflow-x-auto">
            <ExternalStatImage
              src={`https://ghchart.rshah.org/7C5CFC/${username}`}
              alt="Contribution Graph"
              className="w-full min-w-[600px]"
            />
          </div>
        </FadeIn>

        <div className="text-center mt-8">
          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-secondary hover:text-white transition-colors font-code"
          >
            View full profile on GitHub →
          </a>
        </div>
      </div>
    </section>
  )
}
