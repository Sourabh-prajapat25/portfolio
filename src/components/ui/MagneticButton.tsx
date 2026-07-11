import { useRef, useState, type ReactNode, type MouseEvent } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface MagneticButtonProps {
  children: ReactNode
  className?: string
  onClick?: () => void
  href?: string
  target?: string
  rel?: string
  variant?: 'primary' | 'secondary' | 'ghost'
  strength?: number
  type?: 'button' | 'submit'
  disabled?: boolean
}

export default function MagneticButton({
  children,
  className,
  onClick,
  href,
  target,
  rel,
  variant = 'primary',
  strength = 0.35,
  type = 'button',
  disabled = false,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([])

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = (e.clientX - rect.left - rect.width / 2) * strength
    const y = (e.clientY - rect.top - rect.height / 2) * strength
    setPos({ x, y })
  }

  function handleMouseLeave() {
    setPos({ x: 0, y: 0 })
  }

  function handleClick(e: MouseEvent<HTMLDivElement>) {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const id = Date.now()
    setRipples((r) => [...r, { id, x: e.clientX - rect.left, y: e.clientY - rect.top }])
    setTimeout(() => setRipples((r) => r.filter((rp) => rp.id !== id)), 600)
    onClick?.()
  }

  const base = 'relative inline-flex items-center justify-center gap-2 rounded-full font-medium px-6 py-3 overflow-hidden transition-colors duration-300 whitespace-nowrap'
  const variants = {
    primary: 'bg-gradient-to-r from-primary to-secondary text-white shadow-[0_0_24px_rgba(124,92,252,0.4)]',
    secondary: 'bg-card text-white border border-white/10 hover:border-primary/50',
    ghost: 'bg-transparent text-white hover:bg-white/5',
  }

  const Wrapper: any = href ? 'a' : 'div'

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.1 }}
      className="inline-block"
    >
      <Wrapper
        href={href}
        target={target}
        rel={rel}
        type={!href ? type : undefined}
        disabled={disabled}
        onClick={handleClick}
        className={cn(base, variants[variant], disabled && 'opacity-50 cursor-not-allowed', className)}
      >
        {children}
        {ripples.map((r) => (
          <span
            key={r.id}
            className="absolute rounded-full bg-white/40 pointer-events-none animate-ping"
            style={{
              left: r.x - 10,
              top: r.y - 10,
              width: 20,
              height: 20,
            }}
          />
        ))}
      </Wrapper>
    </motion.div>
  )
}
