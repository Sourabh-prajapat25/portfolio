import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface MarqueeProps {
  children: ReactNode
  reverse?: boolean
  className?: string
}

export default function Marquee({ children, reverse = false, className }: MarqueeProps) {
  return (
    <div className={cn('overflow-hidden relative', className)}>
      <div
        className={cn('marquee-track', reverse ? 'animate-marquee-reverse' : 'animate-marquee')}
        style={{ animationDuration: '28s' }}
      >
        {children}
        {children}
      </div>
      <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-bg to-transparent z-10" />
      <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-bg to-transparent z-10" />
    </div>
  )
}
