export type Project = {
  slug: string
  title: string
  description: string
  organisation: string
  role: string
  status: string
  href: string
  image?: string
  tools: string[]
  logo: string
}

export const projects: Project[] = [
  {
    slug: 'support-agent',
    organisation: 'Personal Project',
    role: 'Full Stack Developer',
    logo: '/images/projects/support-agent-logo.webp',
    title: 'AI Support Agent',
    description:
      'An AI support bot for an electronics store. It checks real orders, files refunds that a human must approve, and hands the chat to a support agent when it gets stuck.',
    status: 'In Progress',
    href: 'https://github.com/cb-here/support_agent_ai',
    image: '/images/projects/support-agent.webp',
    tools: ['Python', 'FastAPI', 'LangGraph', 'PostgreSQL', 'React', 'TypeScript']
  },
  {
    slug: 'abhyaas',
    organisation: 'Personal Project',
    role: 'Full Stack Developer',
    logo: '/images/projects/abhyaas-logo.webp',
    title: 'Abhyaas',
    description:
      'My learning notes as a website: the decisions, bugs and real code behind each project, with a quiz to test yourself.',
    status: 'Deployed',
    href: 'https://cb-here.github.io/abhyaas/',
    image: '/images/projects/abhyaas.webp',
    tools: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS']
  },
  {
    slug: 'suno-kahani',
    organisation: 'Personal Project',
    role: 'Full Stack Developer',
    logo: '/images/projects/suno-kahani-logo.webp',
    title: 'Suno Kahani',
    description: 'Story-to-audio generator with Hinglish→Hindi translation and real-time text-to-speech playback.',
    status: 'In Progress',
    href: 'https://suno-kahani.vercel.app/',
    image: '/images/projects/suno-kahani.webp',
    tools: ['React', 'Node.js', 'Express', 'TTS', 'Hinglish Translation']
  },
  {
    slug: 'quickserve',
    organisation: 'Personal Project',
    role: 'Full Stack Developer',
    logo: '/images/projects/quickserve-logo.webp',
    title: 'Quickserve',
    description: 'Book trusted household workers like cleaners, cooks and plumbers, with real-time slot booking.',
    status: 'Deployed',
    href: 'https://github.com/cb-here/QuickServe',
    image: '/images/projects/quickserve.webp',
    tools: ['React', 'Node.js', 'MongoDB']
  }
]
