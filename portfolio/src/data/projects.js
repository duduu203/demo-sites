/**
 * Portfolio projects data.
 * To publish a "Coming Soon" project, change `status` to "live"
 * and fill in `liveUrl` and `githubUrl`.
 */
export const projects = [
  {
    id: 'roast-and-bloom',
    title: 'Roast & Bloom',
    category: 'Specialty Café Website',
    status: 'live',
    statusLabel: 'Live Demo',
    description:
      'Editorial, minimalist website for an artisanal coffee roastery. Features a responsive layout, curated menu showcase, tasting notes, and warm typographic hierarchy designed to drive foot traffic and orders.',
    techStack: ['React', 'Tailwind CSS', 'Vite', 'Responsive UI'],
    liveUrl: 'https://roast-and-bloom-one.vercel.app/',
    githubUrl: 'https://github.com/duduu203/demo-sites/tree/main/roast-and-bloom',
    previewStyle: 'cafe',
  },
  {
    id: 'kuro-studio',
    title: 'KURO STUDIO',
    category: 'Streetwear E-Commerce Store',
    status: 'live',
    statusLabel: 'Live Demo',
    description:
      'Brutalist dark-mode streetwear storefront with live category filtering, an interactive product quick-view modal, dynamic sizing logic, and a slide-over cart drawer complete with a checkout flow.',
    techStack: ['React', 'Tailwind CSS', 'State Management', 'E-Commerce'],
    liveUrl: 'https://kuro-studio-delta.vercel.app/',
    githubUrl: 'https://github.com/duduu203/demo-sites/tree/main/kuro-studio',
    previewStyle: 'streetwear',
  },
  {
    id: 'finflow',
    title: 'FinFlow — SaaS Financial Analytics Dashboard',
    category: 'Fintech Web App',
    status: 'live',
    statusLabel: 'Live Demo',
    description:
      'Light & dark mode fintech dashboard with real-time PostgreSQL (Supabase) CRUD persistence, interactive cash flow charts, category breakdowns, and responsive mobile cards.',
    techStack: ['React', 'Tailwind CSS', 'Supabase', 'Recharts', 'Vite'],
    liveUrl: 'https://finflow-eight-nu.vercel.app/',
    githubUrl: 'https://github.com/duduu203/demo-sites/tree/main/finflow',
    previewStyle: 'dashboard',
  },
  {
    id: 'haven-estates',
    title: 'Haven Estates',
    category: 'Luxury Real Estate',
    status: 'live',
    statusLabel: 'Live Demo',
    description:
      'A refined, editorial-style luxury real estate web application featuring dynamic filtering, persistent favorites drawer, interactive photo galleries, and private viewing scheduling.',
    techStack: ['React', 'Tailwind CSS', 'Vite', 'Lucide Icons'],
    liveUrl: 'https://haven-estates-three.vercel.app/',
    githubUrl: 'https://github.com/duduu203/demo-sites/tree/main/haven-estates',
    previewStyle: 'realestate',
  },
]
