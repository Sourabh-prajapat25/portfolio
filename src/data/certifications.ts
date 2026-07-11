export interface Certification {
  id: string
  title: string
  issuer: string
  date: string
  credentialUrl?: string
  image?: string
}

export const certifications: Certification[] = [
  {
    id: 'aiml-edunet',
    title: 'AI & ML Internship Certification',
    issuer: 'Edunet Foundation',
    date: '2024',
    credentialUrl: '',
  },
  {
    id: 'react-zetpeak',
    title: 'React Developer Internship Certification',
    issuer: 'Zetpeak',
    date: '2025',
    credentialUrl: '',
  },
  {
    id: 'gdsc-lead',
    title: 'GDSC Web Development Lead Certificate',
    issuer: 'Google Developer Student Clubs',
    date: '2024',
    credentialUrl: '',
  },
]
