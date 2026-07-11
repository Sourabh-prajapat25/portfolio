export interface FAQItem {
  id: string
  question: string
  answer: string
}

export const faq: FAQItem[] = [
  {
    id: 'q1',
    question: 'What kind of roles are you looking for?',
    answer: "I'm currently open to Full Stack Developer, SDE, and AI/ML Engineer internships or full-time roles where I can contribute to building impactful, scalable products.",
  },
  {
    id: 'q2',
    question: 'What technologies do you specialize in?',
    answer: 'I specialize in the React/Next.js ecosystem for frontend, Node.js/Express for backend, and Python for AI/ML work including NLP, RAG pipelines, and LLM applications.',
  },
  {
    id: 'q3',
    question: 'Are you available for freelance projects?',
    answer: "Yes! I'm open to freelance and contract work, especially for web applications and AI-powered tools. Feel free to reach out via email or LinkedIn.",
  },
  {
    id: 'q4',
    question: 'Where are you based and are you open to relocation?',
    answer: "I'm based in Indore, Madhya Pradesh, India. I'm open to remote work as well as relocation for the right opportunity.",
  },
  {
    id: 'q5',
    question: 'How can I get in touch with you?',
    answer: 'The best way is via email at prajapatsourabh725@gmail.com or through the contact form below. You can also connect with me on LinkedIn or GitHub.',
  },
]
