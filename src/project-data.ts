export type AppProject = {
  slug: string
  name: string
  category: string
  tagline: string
  description: string
  stack: string[]
  features: [string, string][]
  repository: string
  demo?: string
  preview?: { path: string; alt: string; caption: string }
}

export const appProjects: AppProject[] = [
  {
    slug: 'tripgenius',
    name: 'TripGenius AI',
    category: 'Full-stack travel planner',
    tagline: 'Build a route that works before you book.',
    description: 'TripGenius brings itineraries, reservations and budgets into one workspace. Compare two routes, assign nights and transfers to each city, then keep a copy of the plan for when you are offline. The hosted assistant uses a built-in travel guide; Gemini can be enabled in a separately configured instance.',
    stack: ['React', 'Express', 'Neon PostgreSQL', 'Leaflet'],
    features: [
      ['Multi-city itineraries', 'Set nights per city and compare estimated fares, travel time and full days at each destination.'],
      ['Group expenses and offline plans', 'Split shared costs, attach private booking notes and export a self-contained itinerary.'],
      ['Interactive world atlas', 'Explore countries and open curated destination guides from the map.'],
    ],
    preview: { path: '/project-previews/tripgenius.webp', alt: 'A teal mountain landscape with two orange location pins and a dotted route', caption: 'AI-generated concept illustration.' },
    repository: 'https://github.com/sourajit-01/TripGenius-AI',
    demo: 'https://tripgenius-planner.vercel.app/',
  },
  {
    slug: 'codearena',
    name: 'CodeArena',
    category: 'Full-stack coding platform',
    tagline: 'Practice algorithms with an integrated online judge.',
    description: 'CodeArena keeps problem statements, a Monaco editor and judging results in one workspace. Work through the practice catalog by topic or difficulty, run sample inputs, and submit solutions against the full test suite.',
    stack: ['Next.js', 'Spring Boot', 'PostgreSQL', 'Vercel Sandbox'],
    features: [
      ['100 original problems', 'Browse by topic or difficulty and follow examples, hints and editorials.'],
      ['Online judge', 'Write C, C++, Java or Python in Monaco and check submissions against hidden cases.'],
      ['Contests and study tools', 'Practice with timed contests and track drafts, study lists and progress.'],
    ],
    preview: { path: '/project-previews/codearena.webp', alt: 'Purple 3D coding brackets facing each other over a circular podium', caption: 'AI-generated concept illustration.' },
    repository: 'https://github.com/sourajit-01/CodeArena',
    demo: 'https://codearena-play.vercel.app/',
  },
  {
    slug: 'medicare',
    name: 'MediCare',
    category: 'Full-stack healthcare portal',
    tagline: 'Appointments, care records and health readings in one place.',
    description: 'MediCare gives patients, clinicians and administrators separate tools in the same care portal. Patients can book visits, review prescribed care and store reports privately. The hosted Care assistant provides labeled educational guidance, not clinical advice.',
    stack: ['React', 'Express', 'Neon PostgreSQL', 'Vercel Blob'],
    features: [
      ['Appointment workflow', 'Find verified clinicians by specialty and book, reschedule or cancel a visit.'],
      ['Private care records', 'Combine reports, prescriptions and clinician notes into a patient timeline with access controls.'],
      ['Health trends', 'Track heart rate, systolic blood pressure and steps over time.'],
    ],
    preview: { path: '/project-previews/medicare.webp', alt: 'A cream medical cross wrapped by a stethoscope', caption: 'AI-generated concept illustration.' },
    repository: 'https://github.com/sourajit-01/MediCare',
    demo: 'https://medicare-ai-portal.vercel.app/',
  },
  {
    slug: 'connectai',
    name: 'ConnectAI',
    category: 'Full-stack messaging app',
    tagline: 'Direct and group conversations with shared media.',
    description: 'ConnectAI brings direct messages, group chats and file sharing into a React workspace. The Express and Socket.IO stack supports real-time communication in a compatible deployment, while Neon PostgreSQL stores conversation data. Gemini assistance is optional.',
    stack: ['React', 'Express', 'Socket.IO', 'Neon PostgreSQL'],
    features: [
      ['Direct and group chats', 'Start private conversations or keep a group discussion in one place.'],
      ['Media and profiles', 'Share files and personalize profiles with photos.'],
      ['Optional assistant', 'Connect a server-side Gemini integration for in-app assistance.'],
    ],
    preview: { path: '/project-previews/connectai.webp', alt: 'Two interlocking coral chat bubbles against a plum background', caption: 'AI-generated concept illustration.' },
    repository: 'https://github.com/sourajit-01/ConnectAI',
    demo: 'https://talk-on-connectai.vercel.app/',
  },
  {
    slug: 'ecosight',
    name: 'EcoSight',
    category: 'Geospatial analytics & ML',
    tagline: 'Compare satellite observations and explore land-cover change.',
    description: 'EcoSight is an environmental change workspace for comparing satellite scenes, exploring spectral indices, and exporting referenced rasters and features. The hosted Sundarbans demo uses actual Sentinel-2 observations; custom analyses and model experiments can be reproduced locally.',
    stack: ['Next.js', 'FastAPI', 'Rasterio', 'PyTorch'],
    features: [
      ['Scene comparison', 'Swipe between acquisition dates and inspect vegetation and water indices.'],
      ['Live catalog search', 'Find Sentinel-2 and Landsat scenes by region, date range and cloud cover.'],
      ['Geospatial and model outputs', 'Download GeoTIFF or GeoJSON results and explore experimental land-cover predictions.'],
    ],
    preview: { path: '/project-previews/ecosight.webp', alt: 'Stacked satellite terrain tiles showing a river through green mangroves', caption: 'AI-generated concept illustration.' },
    repository: 'https://github.com/sourajit-01/EcoSight',
    demo: 'https://ecosight-atlas.vercel.app/',
  },
  {
    slug: 'bookswap',
    name: 'BookSwap',
    category: 'Mobile application',
    tagline: 'Give used textbooks a second shelf.',
    description: 'BookSwap is a Flutter marketplace for students to find, list and exchange used academic books. Firebase lets students sign in and manage their own listings, while Firestore and Cloud Storage hold the listing details and photos.',
    stack: ['Flutter', 'Dart', 'Firebase Auth', 'Cloud Firestore', 'Firebase Storage'],
    features: [
      ['Search and save listings', 'Browse recent titles, filter by category and save listings to revisit later.'],
      ['Sell or exchange', 'Post a used book with condition, location and an optional photo, then manage your own listings.'],
      ['Ownership controls', 'Firestore and Storage rules restrict edits and deletes to the account that owns a listing.'],
    ],
    preview: { path: '/project-previews/bookswap.webp', alt: 'Two books circling one another with bronze exchange arrows', caption: 'AI-generated concept illustration.' },
    repository: 'https://github.com/sourajit-01/BookSwap',
  },
  {
    slug: 'foodbridge',
    name: 'FoodBridge',
    category: 'Mobile food rescue app',
    tagline: 'Get surplus food to people who need it.',
    description: 'FoodBridge connects surplus-food donors, verified receivers, and volunteers. Receivers can find nearby donations, donors can manage requests, and volunteers can coordinate pickups and deliveries. The app uses Supabase for the backend and Firebase Cloud Messaging for notifications.',
    stack: ['Flutter', 'Supabase', 'Firebase Cloud Messaging', 'PostgreSQL', 'PostGIS'],
    features: [
      ['Nearby donation discovery', 'Find available food and request a quantity within the donor’s pickup window.'],
      ['Pickup and delivery coordination', 'Assign a volunteer, track the rescue through each stage, and confirm delivery.'],
      ['Role-based workflows', 'Give donors, verified receivers, volunteers, and administrators separate tools for their part in the rescue.'],
    ],
    preview: { path: '/project-previews/foodbridge.webp', alt: 'A sculpted bridge connecting a crate of vegetables to a bowl of food', caption: 'AI-generated concept illustration.' },
    repository: 'https://github.com/sourajit-01/FoodBridge',
  },
]

export const appProjectPath = (slug: string) => `/projects/${slug}/`
