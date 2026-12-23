export const person = {
  name: 'Sourajit Mukherjee',
  role: 'Aspiring Software Developer',
  secondRole: 'Application Developer',
  university: 'KIIT University',
  graduation: '2029',
  location: 'Bhubaneswar, India',
  cgpa: '9.34',
  languages: ['English', 'Hindi', 'Bengali'],
  email: 'sourajitmukherjee2006@gmail.com',
  summary: 'I’m a second-year computer science student at KIIT. I build in C++ to understand what happens behind the screen.',
  bio: [
    'I’m Sourajit Mukherjee, a Computer Science student passionate about building technology that makes a difference. With C++ as my foundation in programming and problem-solving, my interests span full-stack web development and mobile applications.',
    'I enjoy exploring new technologies, strengthening my understanding of data structures and algorithms, solving complex problems, and transforming ambitious ideas into meaningful digital experiences. For me, coding isn’t just about making things work — it’s about making things matter.',
    'Away from the keyboard, you’ll find me playing the guitar, hitting the volleyball court, or getting lost in music. And someday, I hope to explore the world with nothing but a laptop, a backpack, and an endless curiosity for what lies ahead.',
  ],
}

export const navigation = [
  ['about', 'About'], ['education', 'Education'], ['skills', 'Toolkit'],
  ['projects', 'Projects'], ['experience', 'Internships'], ['achievements', 'Achievements'],
  ['certifications', 'Certificates'], ['contact', 'Contact'],
] as const

export const social = {
  GitHub: 'https://github.com/sourajit-01',
  LinkedIn: 'https://www.linkedin.com/in/sourajit-mukherjee-479253354/',
  X: 'https://x.com/sourajit_01',
  Instagram: 'https://www.instagram.com/sourajit.01/',
  Linktree: 'https://linktr.ee/sourajit.01',
  LeetCode: 'https://leetcode.com/u/sourajit_01/',
}

export const education = [
  { school: 'KIIT University', program: 'B.Tech Computer Science and Engineering', date: '2025–2029', result: '9.34 CGPA' },
  { school: 'The Assembly of God Church School, Purulia', program: 'Senior Secondary · CBSE Class XII', date: '2025', result: '80.4%' },
  { school: 'The Assembly of God Church School, Purulia', program: 'Secondary · CBSE Class X', date: '2023', result: '91.6%' },
]

export const skills = [
  { id: 'languages', filter: 'Languages', label: 'Languages & web', items: ['C++', 'C', 'Python', 'HTML', 'CSS', 'JavaScript', 'Flutter'] },
  { id: 'apps', filter: 'App development', label: 'App development', items: ['Android Studio', 'Flutter', 'Java', 'Kotlin'] },
  { id: 'data', filter: 'Data', label: 'Data & storage', items: ['SQL', 'Firebase'] },
  { id: 'tooling', filter: 'Tools', label: 'Developer tools', items: ['Linux', 'Git', 'GitHub', 'IntelliJ IDEA', 'Gradle', 'Maven', 'Docker'] },
  { id: 'fundamentals', filter: 'Fundamentals', label: 'CS fundamentals', items: ['Data structures', 'Algorithms', 'Networks', 'Operating systems', 'DBMS'] },
]

export const leetcode = { verified: 'December 3, 2026', solved: 5, easy: 4, medium: 0, hard: 1 }

export const astra = {
  name: 'ASTRA CARE',
  subtitle: 'Astronaut well-being platform',
  path: '/projects/astra-care/',
  cover: '/astra-cover.webp',
  github: 'https://github.com/sourajit-01/ASTRA-CARE',
  demo: null as string | null,
  overview: 'ASTRA CARE is an astronaut well-being prototype that explores how physiological readings and webcam-based analysis could put indicators of stress and fatigue in context. The public prototype opens a webcam with consent and uses simulated scan results to demonstrate the flow.',
  problem: 'During a mission, readings on their own offer limited context. Changes in vitals, sleep, or stress are easier to interpret alongside a personal baseline and recent history.',
  solution: 'The application brings a vitals dashboard, a history view, a webcam scan, and an alert workflow into one interface. It also includes a support companion and a simulation mode for exploring the workflow with sample data.',
  features: [
    ['Vitals and trends', 'Review recent physiological metrics, historical trends, and changes against a personal baseline.'],
    ['Webcam scan prototype', 'Enable the camera and review simulated indicators that demonstrate the scan workflow.'],
    ['Mission context and alerts', 'Record mission context and review or acknowledge alerts.'],
    ['Support and simulation', 'Open the support companion or explore the dashboard with simulated health history.'],
  ],
  stack: ['React', 'Tailwind CSS', 'Recharts', 'face-api.js', 'TensorFlow.js', 'Python', 'FastAPI', 'MongoDB'],
  architecture: [
    ['React interface', 'Dashboard, webcam preview, simulated scan results, charts, and alert acknowledgement.'],
    ['FastAPI service', 'Accepts readings and scan summaries, calculates baselines, and serves alerts and history.'],
    ['MongoDB', 'Stores user profiles, readings, scan summaries, mission context, and alerts.'],
  ],
  screenshots: [] as { src: string; alt: string }[],
}

export const repositories = [
  { name: 'ASTRA CARE', path: 'ASTRA-CARE' },
  { name: 'BookSwap', path: 'BookSwap' },
  { name: 'SpendWise', path: 'SpendWise' },
  { name: 'Folio', path: 'Folio' },
  { name: 'BharatBhraman', path: 'Bharat-Bhraman' },
]

