import { Github, Linkedin, Mail } from 'lucide-react'
import { personal } from '@/data/personal'
import { scrollToId } from '@/lib/utils'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-white/5 pt-16 pb-8">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-2">
            <a href="#hero" onClick={(e) => { e.preventDefault(); scrollToId('hero') }} className="font-heading font-bold text-2xl gradient-text">
              Sourabh Prajapat
            </a>
            <p className="text-muted text-sm mt-4 max-w-sm leading-relaxed">
              {personal.tagline}
            </p>
            <div className="flex items-center gap-3 mt-6">
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full glass flex items-center justify-center hover:border-primary/50 hover:text-primary transition-colors"
              >
                <Github size={18} />
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full glass flex items-center justify-center hover:border-secondary/50 hover:text-secondary transition-colors"
              >
                <Linkedin size={18} />
              </a>
              <a
                href={`mailto:${personal.email}`}
                className="w-10 h-10 rounded-full glass flex items-center justify-center hover:border-accent/50 hover:text-accent transition-colors"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-heading font-semibold mb-4 text-sm uppercase tracking-wider text-muted">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {['about', 'experience', 'projects', 'skills', 'contact'].map((id) => (
                <li key={id}>
                  <button
                    onClick={() => scrollToId(id)}
                    className="text-muted hover:text-white transition-colors capitalize"
                  >
                    {id}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold mb-4 text-sm uppercase tracking-wider text-muted">Contact</h4>
            <ul className="space-y-2 text-sm text-muted">
              <li>{personal.email}</li>
              <li>{personal.phone}</li>
              <li>{personal.location}</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted">
          <p>© {year} Sourabh Prajapat. All rights reserved.</p>
          <p>Designed and Developed with ❤️ by Sourabh Prajapat</p>
        </div>
      </div>
    </footer>
  )
}
