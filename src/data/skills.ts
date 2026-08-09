import { Skill } from '../types';

export const skillsData: Skill[] = [
  // Frontend
  { name: 'TypeScript', category: 'Frontend' },
  { name: 'JavaScript', category: 'Frontend' },
  { name: 'Next.js', category: 'Frontend' },
  { name: 'React Native', category: 'Frontend' },
  { name: 'Expo', category: 'Frontend' },

  // Backend
  { name: 'Node.js', category: 'Backend' },
  { name: 'FastAPI', category: 'Backend' },
  { name: 'PostgreSQL', category: 'Backend' },
  { name: 'Supabase', category: 'Backend' },
  { name: 'Firebase', category: 'Backend' },

  // AI Systems
  { name: 'RAG Pipelines', category: 'AI Systems' },
  { name: 'Gemini API', category: 'AI Systems' },
  { name: 'OpenAI API', category: 'AI Systems' },
  { name: 'Multi-provider Fallback Design', category: 'AI Systems' },
  { name: 'Output Validation', category: 'AI Systems' },

  // Infrastructure
  { name: 'Vercel', category: 'Infrastructure' },
  { name: 'Railway', category: 'Infrastructure' },
  { name: 'EAS Build', category: 'Infrastructure' },
  { name: 'Sentry', category: 'Infrastructure' },
  { name: 'PostHog', category: 'Infrastructure' },
];
