import { FileText, Download, Eye } from 'lucide-react'
import { personal } from '@/data/personal'
import SectionHeading from '@/components/ui/SectionHeading'
import FadeIn from '@/components/ui/FadeIn'
import MagneticButton from '@/components/ui/MagneticButton'

export default function Resume() {
  return (
    <section id="resume" className="relative section-padding">
      <div className="container-custom">
        <SectionHeading eyebrow="Resume" title="Take a closer look" />

        <FadeIn>
          <div className="max-w-2xl mx-auto glass-strong rounded-2xl p-8 md:p-10 text-center gradient-border">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-6">
              <FileText size={28} className="text-primary" />
            </div>
            <h3 className="font-heading font-bold text-xl mb-2">Sourabh Prajapat — Resume</h3>
            <p className="text-muted text-sm mb-8">
              A detailed overview of my experience, projects, education and skills.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <MagneticButton variant="primary" href={personal.resumeUrl} target="_blank">
                <Download size={16} /> Download PDF
              </MagneticButton>
              <MagneticButton variant="secondary" href={personal.resumeUrl} target="_blank">
                <Eye size={16} /> Preview
              </MagneticButton>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
