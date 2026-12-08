export type Credential = {
  title: string
  issuer: string
  date: string
  detail?: string
  image: string
  document: string
}

type InternshipCredential = Credential & {
  description: string
  responsibilities: string[]
}

const image = (name: string) => `/credentials/${name}.webp`

export const internshipCredentials: InternshipCredential[] = [
  {
    title: 'Artificial Intelligence Intern · Generative AI',
    issuer: 'Bharat Space Education Research Centre (BSERC)',
    date: 'Oct–Nov 2026 · 15 days',
    description: 'Built two browser-based tools using HTML, CSS, and JavaScript during the 15-day Def-Space AI internship.',
    responsibilities: [
      'Built an offline image editor with crop, resize, and compression, plus presets for photographs and signatures.',
      'Implemented a résumé builder with section reordering and local data storage.',
    ],
    image: image('intern-ai'),
    document: 'https://drive.google.com/file/d/1xsCjhnlEmnSj7TQCZepZvaGM8bCQaWFk/view?usp=drive_link',
  },
  {
    title: 'Web Development & Designing Intern',
    issuer: 'Oasis Infobyte',
    date: 'Nov–Dec 2025',
    description: 'Completed the AICTE OIB-SIP internship in web development and design, building responsive pages with HTML5, CSS3, and JavaScript.',
    responsibilities: [
      'Developed 5+ responsive web pages and designed 10+ reusable UI components.',
      'Added interactivity with DOM manipulation, event handling, and client-side form validation.',
    ],
    image: image('intern-completion'),
    document: 'https://drive.google.com/file/d/1H61BUunWI5W_GQz8yyygoezPFk_X0i5F/view?usp=drive_link',
  },
]

export const certificates: Credential[] = [
  {
    title: 'Android App Development Bootcamp',
    issuer: 'Udemy',
    date: 'October 2026',
    detail: '51 hours',
    image: image('udemy-android-development'),
    document: 'https://drive.google.com/file/d/15-30YRgkIdb1h_MkSqk0BpOT3UBSEFY4/view?usp=drive_link',
  },
  {
    title: 'Mastering Data Structures & Algorithms Using C and C++',
    issuer: 'Udemy',
    date: 'October 2026',
    detail: '76 hours',
    image: image('udemy-data-structures'),
    document: 'https://drive.google.com/file/d/1kVhO9i1fUP5BUpaUuz3QYPKXOR8qEy3f/view?usp=drive_link',
  },
  {
    title: 'OCI 2025 Certified AI Foundations Associate',
    issuer: 'Oracle University',
    date: 'September 2025',
    image: image('oracle'),
    document: 'https://drive.google.com/file/d/1aMHTSDmWWSxxAPflxk9Y01onCC_J9Me8/view?usp=drive_link',
  },
  {
    title: '5-Day AI Agents Intensive Course',
    issuer: 'Google & Kaggle',
    date: 'December 2025',
    image: image('kaggle'),
    document: 'https://drive.google.com/file/d/1hfXDyJaBZFcNlfbiP7R_0xsZMsZ1q38m/view?usp=drive_link',
  },
  {
    title: 'Gen AI Academy APAC 2026',
    issuer: 'Google Cloud · Hack2skill',
    date: '2026',
    detail: 'Cohort 3',
    image: image('google-cloud'),
    document: 'https://drive.google.com/file/d/1TlsqItRf-ZX22Yng71LCy2HNsTejT_ZC/view?usp=drive_link',
  },
  {
    title: 'AI Odyssey 2025',
    issuer: 'Konnexions · KIIT',
    date: 'September 2025',
    detail: '1st position',
    image: image('ai-odyssey'),
    document: 'https://drive.google.com/file/d/1qg_KOaA6uamX5YLvJtqJZgx7NjJvmikr/view?usp=sharing',
  },
]
