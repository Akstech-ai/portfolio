export interface DeveloperProfile {
  name: string;
  handle: string;
  title: string;
  secondaryTitle: string;
  tagline: string;
  bio: string;
  aboutMe: string;
  professionalSummary: string;
  engineeringPhilosophy: string;
  location: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  avatarUrl: string;
  status: string;
  resumeUrl: string;
  interests?: string[];
}

export interface ChallengeItem {
  challenge: string;
  solution: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  problemSolved: string;
  technologiesUsed: string[];
  challenges: ChallengeItem[];
  architectureOverview?: string;
  category: 'Mobile' | 'Full Stack' | 'AI / LLM' | 'All';
  tags: string[];
  stars?: number;
  forks?: number;
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  macPath: string;
  codeSnippet: {
    filename: string;
    language: string;
    code: string;
  };
  screenshotUrl: string;
  highlights: string[];
  stats?: { label: string; value: string }[];
}

export interface Skill {
  name: string;
  category: 'Mobile' | 'Web' | 'Backend' | 'AI / LLM' | 'Auth & Payments' | 'DevOps & Monitoring' | 'Languages';
}
