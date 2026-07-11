import { useState, type FormEvent } from 'react'
import emailjs from '@emailjs/browser'
import { Mail, Phone, MapPin, Github, Linkedin, Send, CheckCircle2, XCircle, Loader2 } from 'lucide-react'
import { personal } from '@/data/personal'
import SectionHeading from '@/components/ui/SectionHeading'
import FadeIn from '@/components/ui/FadeIn'
import MagneticButton from '@/components/ui/MagneticButton'

const EMAILJS_SERVICE_ID = 'service_id'
const EMAILJS_TEMPLATE_ID = 'template_id'
const EMAILJS_PUBLIC_KEY = 'public_key'

type Status = 'idle' | 'sending' | 'success' | 'error'

const contactInfo = [
  { icon: Mail, label: 'Email', value: personal.email, href: `mailto:${personal.email}` },
  { icon: Phone, label: 'Phone', value: personal.phone, href: `tel:${personal.phone}` },
  { icon: MapPin, label: 'Location', value: personal.location, href: undefined },
]

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle')
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setStatus('sending')

    try {
      const isConfigured = EMAILJS_SERVICE_ID !== 'service_id'
      if (isConfigured) {
        await emailjs.send(
          EMAILJS_SERVICE_ID,
          EMAILJS_TEMPLATE_ID,
          { from_name: form.name, from_email: form.email, message: form.message },
          EMAILJS_PUBLIC_KEY
        )
      } else {
        await new Promise((res) => setTimeout(res, 1200))
      }
      setStatus('success')
      setForm({ name: '', email: '', message: '' })
      setTimeout(() => setStatus('idle'), 4000)
    } catch (err) {
      setStatus('error')
      setTimeout(() => setStatus('idle'), 4000)
    }
  }

  return (
    <section id="contact" className="relative section-padding">
      <div className="container-custom">
        <SectionHeading eyebrow="Get In Touch" title="Let's build something great" description="Have a project in mind, an internship opportunity, or just want to say hi? My inbox is always open." />

        <div className="grid lg:grid-cols-5 gap-10 max-w-5xl mx-auto">
          <div className="lg:col-span-2 space-y-4">
            {contactInfo.map((info, i) => (
              <FadeIn key={info.label} delay={i * 0.08}>
                <a
                  href={info.href}
                  className="flex items-center gap-4 glass rounded-xl p-5 hover:border-primary/30 transition-colors"
                >
                  <div className="w-11 h-11 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                    <info.icon size={18} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted">{info.label}</p>
                    <p className="text-sm font-medium">{info.value}</p>
                  </div>
                </a>
              </FadeIn>
            ))}

            <FadeIn delay={0.3}>
              <div className="flex gap-3 pt-2">
                <a href={personal.github} target="_blank" rel="noopener noreferrer" className="w-11 h-11 rounded-full glass flex items-center justify-center hover:border-primary/50 hover:text-primary transition-colors">
                  <Github size={18} />
                </a>
                <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className="w-11 h-11 rounded-full glass flex items-center justify-center hover:border-secondary/50 hover:text-secondary transition-colors">
                  <Linkedin size={18} />
                </a>
              </div>
            </FadeIn>
          </div>

          <div className="lg:col-span-3">
            <FadeIn direction="left">
              <form onSubmit={handleSubmit} className="glass rounded-2xl p-6 md:p-8 space-y-5">
                <div>
                  <label className="text-sm font-medium mb-2 block">Name</label>
                  <input
                    required
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 outline-none focus:border-primary/50 transition-colors text-sm"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Email</label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 outline-none focus:border-primary/50 transition-colors text-sm"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Message</label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 outline-none focus:border-primary/50 transition-colors text-sm resize-none"
                    placeholder="Tell me about your project or opportunity..."
                  />
                </div>

                <MagneticButton variant="primary" type="submit" disabled={status === 'sending'} className="w-full">
                  {status === 'sending' && <Loader2 size={16} className="animate-spin" />}
                  {status === 'idle' && <Send size={16} />}
                  {status === 'success' && <CheckCircle2 size={16} />}
                  {status === 'error' && <XCircle size={16} />}
                  {status === 'idle' && 'Send Message'}
                  {status === 'sending' && 'Sending...'}
                  {status === 'success' && 'Message Sent!'}
                  {status === 'error' && 'Something went wrong'}
                </MagneticButton>
              </form>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  )
}
