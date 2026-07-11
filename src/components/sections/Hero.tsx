import { useEffect, useState, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Github, Linkedin, ArrowDown, Sparkles } from 'lucide-react'
import { personal, stats } from '@/data/personal'
import { useCounter } from '@/hooks/useCounter'
import MagneticButton from '@/components/ui/MagneticButton'
import AuroraBackground from '@/components/ui/AuroraBackground'
import GridBackground from '@/components/ui/GridBackground'
import { scrollToId } from '@/lib/utils'

function useTypingEffect(words: string[], speed = 80, pause = 1800) {
  const [text, setText] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const currentWord = words[wordIndex % words.length]
    let timeout: ReturnType<typeof setTimeout>

    if (!deleting && text.length < currentWord.length) {
      timeout = setTimeout(() => setText(currentWord.slice(0, text.length + 1)), speed)
    } else if (!deleting && text.length === currentWord.length) {
      timeout = setTimeout(() => setDeleting(true), pause)
    } else if (deleting && text.length > 0) {
      timeout = setTimeout(() => setText(currentWord.slice(0, text.length - 1)), speed / 2)
    } else if (deleting && text.length === 0) {
      setDeleting(false)
      setWordIndex((i) => i + 1)
    }

    return () => clearTimeout(timeout)
  }, [text, deleting, wordIndex, words, speed, pause])

  return text
}

function StatCounter({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  const count = useCounter(value, 1800, inView)

  useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setInView(true)
    }, { threshold: 0.3 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <div ref={ref} className="text-center">
      <div className="text-2xl md:text-3xl font-bold font-heading gradient-text">
        {count}{suffix}
      </div>
      <div className="text-xs md:text-sm text-muted mt-1">{label}</div>
    </div>
  )
}

const floatingTech = ['⚛️', '🐍', '🧠', '☁️', '🔥', '⚡']

function FloatingIcon({ emoji, delay, x, y }: { emoji: string; delay: number; x: string; y: string }) {
  return (
    <motion.div
      className="absolute text-2xl md:text-3xl select-none"
      style={{ left: x, top: y }}
      animate={{ y: [0, -16, 0] }}
      transition={{ duration: 5, repeat: Infinity, delay, ease: 'easeInOut' }}
    >
      {emoji}
    </motion.div>
  )
}

export default function Hero() {
  const typedRole = useTypingEffect(personal.roles)
  const sectionRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, 120])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden"
    >
      <AuroraBackground />
      <GridBackground />

      <motion.div style={{ y, opacity }} className="container-custom relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-accent/20 text-accent text-sm font-code mb-6"
          >
            <Sparkles size={14} /> {personal.availability}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold font-heading leading-[1.05] mb-6"
          >
            Hi, I'm <span className="gradient-text">Sourabh</span>
            <br />
            I build <span className="relative">
              <span className="text-secondary">{typedRole}</span>
              <span className="inline-block w-[2px] h-[0.9em] bg-secondary ml-1 animate-pulse-glow align-middle" />
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-muted text-base md:text-lg max-w-xl mb-8 leading-relaxed"
          >
            {personal.tagline} Based in {personal.location}, crafting performant web apps and exploring
            the frontiers of AI &amp; ML.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-wrap items-center gap-4 mb-10"
          >
            <MagneticButton variant="primary" onClick={() => scrollToId('projects')}>
              View My Work
            </MagneticButton>
            <MagneticButton variant="secondary" onClick={() => scrollToId('contact')}>
              Get In Touch
            </MagneticButton>
            <div className="flex items-center gap-3 ml-1">
              <a href={personal.github} target="_blank" rel="noopener noreferrer" className="w-11 h-11 rounded-full glass flex items-center justify-center hover:border-primary/50 hover:text-primary transition-colors">
                <Github size={18} />
              </a>
              <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className="w-11 h-11 rounded-full glass flex items-center justify-center hover:border-secondary/50 hover:text-secondary transition-colors">
                <Linkedin size={18} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="grid grid-cols-3 sm:grid-cols-5 gap-4 max-w-xl"
          >
            {stats.map((s) => (
              <StatCounter key={s.label} value={s.value} suffix={s.suffix} label={s.label} />
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative hidden lg:block"
        >
          <div className="relative">
            {floatingTech.map((e, i) => (
              <FloatingIcon
                key={i}
                emoji={e}
                delay={i * 0.4}
                x={`${10 + (i % 3) * 35}%`}
                y={`${(i * 17) % 80}%`}
              />
            ))}
            <div className="gradient-border rounded-2xl glass-strong p-6 font-code text-sm shadow-2xl">
              <div className="flex items-center gap-2 mb-4">
                <span className="w-3 h-3 rounded-full bg-red-400/70" />
                <span className="w-3 h-3 rounded-full bg-yellow-400/70" />
                <span className="w-3 h-3 rounded-full bg-green-400/70" />
                <span className="text-muted ml-2 text-xs">sourabh.ts</span>
              </div>
              <pre className="text-muted leading-relaxed overflow-x-auto">
<span className="text-primary">const</span> <span className="text-secondary">developer</span> = {'{'}
{'\n  '}<span className="text-accent">name</span>: <span className="text-yellow-300">'Sourabh Prajapat'</span>,
{'\n  '}<span className="text-accent">role</span>: <span className="text-yellow-300">'Full Stack Dev'</span>,
{'\n  '}<span className="text-accent">stack</span>: [<span className="text-yellow-300">'React'</span>, <span className="text-yellow-300">'Node'</span>, <span className="text-yellow-300">'Python'</span>],
{'\n  '}<span className="text-accent">learning</span>: <span className="text-yellow-300">'RAG + LLMs'</span>,
{'\n  '}<span className="text-accent">available</span>: <span className="text-primary">true</span>,
{'\n'}{'}'};
              </pre>
            </div>
          </div>
        </motion.div>
      </motion.div>

      <motion.button
        onClick={() => scrollToId('about')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted hover:text-white transition-colors z-10"
      >
        <span className="text-xs font-code">Scroll</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
          <ArrowDown size={18} />
        </motion.div>
      </motion.button>
    </section>
  )
}
