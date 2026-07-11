import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useActiveSection } from '@/hooks/useActiveSection'
import { scrollToId, cn } from '@/lib/utils'
import MagneticButton from '@/components/ui/MagneticButton'
import { personal } from '@/data/personal'

const navItems = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'certifications', label: 'Certs' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const active = useActiveSection(navItems.map((n) => n.id))

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  function handleNavClick(id: string) {
    setMobileOpen(false)
    scrollToId(id)
  }

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          scrolled ? 'py-3' : 'py-5'
        )}
      >
        <nav
          className={cn(
            'container-custom flex items-center justify-between rounded-2xl transition-all duration-300',
            scrolled ? 'glass-strong py-2.5 px-5' : 'px-5'
          )}
        >
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault()
              handleNavClick('hero')
            }}
            className="font-heading font-bold text-lg gradient-text"
          >
            SP.
          </a>

          <div className="hidden lg:flex items-center gap-1 glass rounded-full p-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className="relative px-4 py-2 text-sm font-medium text-muted hover:text-white transition-colors rounded-full"
              >
                {active === item.id && (
                  <motion.span
                    layoutId="navPill"
                    className="absolute inset-0 bg-primary/20 border border-primary/40 rounded-full"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
                <span className={cn('relative z-10', active === item.id && 'text-white')}>{item.label}</span>
              </button>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <MagneticButton variant="secondary" href={personal.resumeUrl} target="_blank" className="text-sm px-4 py-2">
              Resume
            </MagneticButton>
            <MagneticButton variant="primary" onClick={() => handleNavClick('contact')} className="text-sm px-4 py-2">
              Hire Me
            </MagneticButton>
          </div>

          <button
            className="lg:hidden p-2 text-white"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed top-[70px] left-4 right-4 z-40 glass-strong rounded-2xl overflow-hidden lg:hidden"
          >
            <div className="p-4 flex flex-col gap-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={cn(
                    'text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors',
                    active === item.id ? 'bg-primary/20 text-white' : 'text-muted hover:bg-white/5'
                  )}
                >
                  {item.label}
                </button>
              ))}
              <div className="flex gap-3 mt-2 px-4">
                <MagneticButton variant="secondary" href={personal.resumeUrl} target="_blank" className="text-sm px-4 py-2 flex-1">
                  Resume
                </MagneticButton>
                <MagneticButton variant="primary" onClick={() => handleNavClick('contact')} className="text-sm px-4 py-2 flex-1">
                  Hire Me
                </MagneticButton>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
