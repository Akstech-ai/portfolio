import { Skill } from '../types';

export const skillsData: Skill[] = [
  // Mobile
  { name: 'React Native', category: 'Mobile' },
  { name: 'Expo', category: 'Mobile' },
  { name: 'EAS Build', category: 'Mobile' },
  { name: 'TypeScript', category: 'Mobile' },

  // Web
  { name: 'React 19', category: 'Web' },
  { name: 'Next.js 14', category: 'Web' },
  { name: 'Vite', category: 'Web' },
  { name: 'Tailwind CSS', category: 'Web' },
  { name: 'shadcn/ui', category: 'Web' },

  // Backend
  { name: 'Node.js', category: 'Backend' },
  { name: 'Express', category: 'Backend' },
  { name: 'Supabase (PostgreSQL + RLS)', category: 'Backend' },
  { name: 'Firebase Firestore', category: 'Backend' },

  // AI / LLM
  { name: 'Gemini API', category: 'AI / LLM' },
  { name: 'OpenAI API', category: 'AI / LLM' },
  { name: 'LLM Pipelines', category: 'AI / LLM' },
  { name: 'MCP Integrations', category: 'AI / LLM' },

  // Auth & Payments
  { name: 'Supabase Auth', category: 'Auth & Payments' },
  { name: 'Firebase Auth', category: 'Auth & Payments' },
  { name: 'RevenueCat Paywalls', category: 'Auth & Payments' },
  { name: 'Google Play Billing', category: 'Auth & Payments' },

  // DevOps & Monitoring
  { name: 'Vercel CI/CD', category: 'DevOps & Monitoring' },
  { name: 'EAS Build Pipeline', category: 'DevOps & Monitoring' },
  { name: 'GitHub Actions', category: 'DevOps & Monitoring' },
  { name: 'Sentry Crash Monitoring', category: 'DevOps & Monitoring' },
  { name: 'PostHog Analytics', category: 'DevOps & Monitoring' },
  { name: 'Vercel Analytics', category: 'DevOps & Monitoring' },

  // Languages
  { name: 'TypeScript', category: 'Languages' },
  { name: 'JavaScript (ES2022+)', category: 'Languages' },
  { name: 'SQL', category: 'Languages' },
];
