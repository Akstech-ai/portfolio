import { Project } from '../types';

export const projectsData: Project[] = [
  {
    id: "zora-focus",
    title: "Zora — React Native Focus & Productivity App",
    description: "Gamified mobile productivity platform with Pomodoro sessions, habit tracking, and RevenueCat subscription paywalls.",
    longDescription: "A production mobile productivity platform built with React Native and Expo. Features gamified Pomodoro timers, habit tracking streaks, task management, per-user PostgreSQL database isolation with Supabase Row Level Security (RLS), RevenueCat paywalls with Google Play Billing, and Sentry crash monitoring. Deployed via Expo EAS Build to Android and structured for App Store submission.",
    problemSolved: "Mobile productivity apps often fail due to poor retention, lack of monetization architecture, and weak user data isolation. Zora solves this with gamified focus sessions, strict Supabase RLS per-user data isolation, RevenueCat subscription tiers, and production crash telemetry.",
    technologiesUsed: ["React Native", "Expo", "TypeScript", "Supabase (PostgreSQL + RLS)", "RevenueCat", "Google Play Billing", "Sentry", "EAS Build"],
    challenges: [
      {
        challenge: "Managing subscription gating and in-app purchase receipts across mobile releases seamlessly.",
        solution: "Integrated RevenueCat SDK with Google Play Billing integration, handling entitlements, paywalls, and subscriber status caching locally with fast UI unlocks."
      },
      {
        challenge: "Ensuring zero cross-tenant data leaks for private user tasks and habit streaks.",
        solution: "Enforced database-level PostgreSQL Row Level Security (RLS) policies tied directly to Supabase Auth user IDs."
      }
    ],
    architectureOverview: "Expo React Native client with EAS Build CI/CD, connecting to Supabase Auth & PostgreSQL database with RLS policies, RevenueCat paywall gating, and Sentry telemetry.",
    category: "Mobile",
    tags: ["React Native", "Expo", "TypeScript", "Supabase", "RevenueCat", "Sentry", "EAS Build"],
    githubUrl: "https://github.com/Aryan-dev017/Zora-focus",
    featured: true,
    macPath: "~/projects/zora-focus/src/services/paywall.ts",
    codeSnippet: {
      filename: "paywall.ts",
      language: "typescript",
      code: `import Purchases, { PurchasesPackage } from 'react-native-purchases';
import * as Sentry from '@sentry/react-native';

export async function purchaseProTier(pkg: PurchasesPackage): Promise<boolean> {
  try {
    const { customerInfo } = await Purchases.purchasePackage(pkg);
    const isPro = typeof customerInfo.entitlements.active['pro_access'] !== 'undefined';
    return isPro;
  } catch (error: any) {
    if (!error.userCancelled) {
      Sentry.captureException(error);
    }
    return false;
  }
}`
    },
    screenshotUrl: "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=1200&q=80",
    highlights: [
      "Gamified Pomodoro sessions & task management",
      "Habit tracking streaks & real-time analytics",
      "RevenueCat paywall & Google Play Billing",
      "Sentry crash monitoring & error tracking",
      "Supabase PostgreSQL + Row Level Security (RLS)",
      "Supabase Auth per-user data isolation",
      "Expo EAS Build pipeline for Android & App Store"
    ],
    stats: [
      { label: "Platform", value: "React Native & Expo" },
      { label: "Monetization", value: "RevenueCat Paywalls" },
      { label: "Database", value: "Supabase PostgreSQL + RLS" }
    ]
  },
  {
    id: "devconnect",
    title: "DevConnect — Developer Social Platform",
    description: "Full-stack developer social platform with real-time messaging, tech stack peer search, and Gemini AI profile generation.",
    longDescription: "A full-stack social platform for developers featuring sub-second real-time messaging using Supabase Realtime, developer peer discovery and search filtered by tech stack, and a connection request system. Features Gemini AI for intelligent profile summaries and developer recommendations, edge functions, live presence indicators, and a PostgreSQL schema protected by RLS policies. Deployed to Vercel with automated CI/CD.",
    problemSolved: "Connecting developers through specific technical skill overlaps while enabling instant low-latency chat without expensive WebSocket server maintenance.",
    technologiesUsed: ["React 19", "TypeScript", "Supabase Realtime", "PostgreSQL", "Gemini API", "Vite", "Tailwind CSS", "Vercel CI/CD"],
    challenges: [
      {
        challenge: "Maintaining low-latency live message synchronization and presence indicators across browser tabs.",
        solution: "Leveraged Supabase Realtime websocket channels with broadcast presence states and optimistic UI message dispatching."
      },
      {
        challenge: "Securing private conversations and profile connections at the database layer.",
        solution: "Constructed comprehensive PostgreSQL RLS policies ensuring users can only read messages belonging to channels they are participants in."
      }
    ],
    architectureOverview: "React 19 SPA powered by Vite and Tailwind CSS, communicating with Supabase PostgreSQL (RLS), Supabase Realtime for instant messaging, and Gemini API for smart matchmaking.",
    category: "Full Stack",
    tags: ["React 19", "TypeScript", "Supabase Realtime", "Gemini API", "Vite", "Tailwind CSS", "Vercel"],
    githubUrl: "https://github.com/Aryan-dev017/devconnect--2-",
    liveUrl: "https://devconnect-2.vercel.app",
    featured: true,
    macPath: "~/projects/devconnect/src/services/messaging.ts",
    codeSnippet: {
      filename: "messaging.ts",
      language: "typescript",
      code: `import { supabase } from '../lib/supabaseClient';

export function subscribeToRealtimeChat(channelId: string, onMessage: (msg: any) => void) {
  return supabase
    .channel(\`chat:\${channelId}\`)
    .on('postgres_changes', { 
      event: 'INSERT', 
      schema: 'public', 
      table: 'messages',
      filter: \`channel_id=eq.\${channelId}\`
    }, (payload) => {
      onMessage(payload.new);
    })
    .subscribe();
}`
    },
    screenshotUrl: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
    highlights: [
      "Real-time messaging via Supabase Realtime channels",
      "Developer peer discovery & tech stack filtering",
      "Gemini AI assisted profile generation & recommendations",
      "PostgreSQL schema with strict RLS policies",
      "Edge functions & live presence status indicators",
      "Vercel CI/CD automated deployment"
    ],
    stats: [
      { label: "Realtime", value: "Supabase WebSockets" },
      { label: "Frontend", value: "React 19 + Vite" },
      { label: "Deployment", value: "Vercel CI/CD" }
    ]
  },
  {
    id: "fitpulse",
    title: "Fit-Pulse — AI-Powered Personal Fitness Coach",
    description: "AI fitness coach with dynamic calorie tracking, 7-day workout planner, and proprietary muscle fatigue scoring.",
    longDescription: "Shipped an AI fitness coach web application with dynamic calorie tracking, a 7-day customized workout planner, and a proprietary muscle fatigue scoring engine. Integrates Google Gemini API for personalized meal and workout plan generation based on individual user biometrics and fitness targets. Built on Firebase Auth, Cloud Firestore, Next.js server components, and Vercel Analytics instrumentation.",
    problemSolved: "Generic fitness plans fail to adapt to real-time muscle fatigue and individual biometric constraints. Fit-Pulse provides adaptive AI routines with structured output schema validation and Firestore synchronization.",
    technologiesUsed: ["Next.js", "TypeScript", "Firebase Auth", "Firestore", "Gemini API", "shadcn/ui", "Vercel"],
    challenges: [
      {
        challenge: "Generating deterministic, structured JSON workout routines from free-form LLM prompts.",
        solution: "Configured Gemini API structured output response schemas with fallback validation logic and client-side error boundaries."
      },
      {
        challenge: "Syncing user nutrition logs and workout history in real-time across devices.",
        solution: "Designed Firestore document hierarchy with subcollections for daily logs, integrated with Next.js server components and client-side listeners."
      }
    ],
    architectureOverview: "Next.js application utilizing Server Components, Firebase Auth & Firestore database, Gemini API for constrained fitness generation, and Vercel Analytics.",
    category: "AI / LLM",
    tags: ["Next.js", "TypeScript", "Firebase", "Gemini API", "shadcn/ui", "Vercel"],
    githubUrl: "https://github.com/Aryan-dev017/studio",
    liveUrl: "https://studio-five-pink-78.vercel.app",
    featured: true,
    macPath: "~/projects/fitpulse/src/lib/geminiFitness.ts",
    codeSnippet: {
      filename: "geminiFitness.ts",
      language: "typescript",
      code: `import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generatePersonalizedMealPlan(biometrics: any) {
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: \`Generate a 7-day high-protein meal plan for: \${JSON.stringify(biometrics)}\`,
  });
  return response.text;
}`
    },
    screenshotUrl: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1200&q=80",
    highlights: [
      "Dynamic calorie tracking & 7-day workout planner",
      "Proprietary muscle fatigue scoring system",
      "Gemini API personalized meal plans from biometrics",
      "Firebase Auth + Cloud Firestore persistent data",
      "Next.js Server Components architecture",
      "Vercel Analytics telemetry instrumentation"
    ],
    stats: [
      { label: "AI Engine", value: "Gemini 2.5 Flash" },
      { label: "Auth / DB", value: "Firebase & Firestore" },
      { label: "Deployment", value: "Vercel Production" }
    ]
  },
  {
    id: "modern-writer",
    title: "Modern-Writer — Worldbuilding OS for Fiction Writers",
    description: "Creative worldbuilding platform with character relationship graphs, lore archives, and scene timeline management.",
    longDescription: "A specialized productivity OS for fiction writers and worldbuilders. Features interactive character relationship graphs, comprehensive lore archives, and chronological scene timeline management. Built on Next.js, TypeScript, and Supabase Auth with strict PostgreSQL Row Level Security (RLS) ensuring total privacy of creative works, integrated with PostHog for feature-level behavioral analytics.",
    problemSolved: "Fiction writers struggle with fragmented notes and inconsistent story continuity. Modern-Writer unifies character dynamics, world lore, and scene timelines in a single secure environment.",
    technologiesUsed: ["Next.js", "TypeScript", "Supabase (PostgreSQL + RLS)", "Supabase Auth", "PostHog Analytics", "Tailwind CSS", "Vercel"],
    challenges: [
      {
        challenge: "Rendering and updating dynamic character connection graphs efficiently.",
        solution: "Built optimized interactive graph state models with responsive node updates and persisted relation metadata in Supabase."
      },
      {
        challenge: "Protecting sensitive intellectual property and unreleased draft manuscripts.",
        solution: "Implemented per-author Supabase Row Level Security (RLS) policies guaranteeing zero cross-author data access."
      }
    ],
    architectureOverview: "Next.js application featuring interactive relationship graph visualizers, Supabase PostgreSQL with RLS, and PostHog analytics.",
    category: "Full Stack",
    tags: ["Next.js", "TypeScript", "Supabase RLS", "PostHog", "Tailwind CSS", "Vercel"],
    githubUrl: "https://github.com/Aryan-dev017/Modern-writer",
    liveUrl: "https://modern-writer.vercel.app",
    featured: true,
    macPath: "~/projects/modern-writer/src/lib/timelineStore.ts",
    codeSnippet: {
      filename: "timelineStore.ts",
      language: "typescript",
      code: `export interface StoryScene {
  id: string;
  chapterId: string;
  orderIndex: number;
  charactersInvolved: string[];
  summary: string;
  timelineTimestamp: string;
}

export async function fetchAuthorTimeline(authorId: string): Promise<StoryScene[]> {
  const { data, error } = await supabase
    .from('story_scenes')
    .select('*')
    .eq('author_id', authorId)
    .order('order_index', { ascending: true });
    
  if (error) throw error;
  return data || [];
}`
    },
    screenshotUrl: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=80",
    highlights: [
      "Interactive character relationship graphs",
      "Comprehensive lore archives & world encyclopedias",
      "Scene timeline & story continuity management",
      "Supabase Auth with per-author RLS isolation",
      "PostHog feature-level user behavioral analytics",
      "Production deployment on Vercel"
    ],
    stats: [
      { label: "Frontend", value: "Next.js + Tailwind" },
      { label: "Security", value: "Supabase RLS Policies" },
      { label: "Analytics", value: "PostHog Behavioral" }
    ]
  },
  {
    id: "sahay-ai",
    title: "Sahay — AI Strategy & Analysis Engine",
    description: "Mobile AI engine aggregating multi-source data pipelines with LLM reasoning for real-time actionable insights.",
    longDescription: "A mobile strategic analysis engine built with React Native and Expo. Ingests and aggregates multi-source data streams through structured LLM reasoning pipelines to deliver real-time actionable insights. Features deep integration with Supabase for data synchronization, PostHog behavioral analytics, and Sentry error tracking for production-grade observability.",
    problemSolved: "Raw data streams are often overwhelming and lack actionable synthesis on mobile devices. Sahay aggregates pipelines and leverages LLM reasoning to produce prioritized tactical insights.",
    technologiesUsed: ["React Native", "Expo", "TypeScript", "Supabase", "LLM Pipelines", "Sentry", "PostHog"],
    challenges: [
      {
        challenge: "Handling variable LLM latency while maintaining a smooth 60fps mobile interface.",
        solution: "Architected background pipeline processing with Supabase change events and streamed summary cards to the React Native UI."
      },
      {
        challenge: "Monitoring runtime edge cases and query failures in production across diverse devices.",
        solution: "Integrated comprehensive Sentry error tracking with breadcrumbs and PostHog user event tracking for full observability."
      }
    ],
    architectureOverview: "React Native Expo mobile app connecting to Supabase data layer and LLM pipeline orchestration with Sentry and PostHog observability.",
    category: "AI / LLM",
    tags: ["React Native", "Expo", "TypeScript", "Supabase", "LLM Pipelines", "Sentry", "PostHog"],
    githubUrl: "https://github.com/Aryan-dev017/sahay",
    featured: true,
    macPath: "~/projects/sahay/src/pipelines/strategyEngine.ts",
    codeSnippet: {
      filename: "strategyEngine.ts",
      language: "typescript",
      code: `import * as Sentry from '@sentry/react-native';

export async function processDataPipelineWithLLM(dataStream: any[]) {
  try {
    const summary = await orchestrateLLMReasoning(dataStream);
    return {
      status: 'success',
      insights: summary.insights,
      timestamp: new Date().toISOString()
    };
  } catch (err) {
    Sentry.captureException(err, { extra: { streamSize: dataStream.length } });
    throw err;
  }
}`
    },
    screenshotUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    highlights: [
      "Multi-source data aggregation pipelines",
      "LLM reasoning engine for real-time strategic insights",
      "React Native & Expo cross-platform mobile client",
      "Supabase backend synchronization",
      "PostHog behavioral analytics instrumentation",
      "Sentry error tracking & production observability"
    ],
    stats: [
      { label: "Platform", value: "React Native & Expo" },
      { label: "Intelligence", value: "LLM Reasoning Pipelines" },
      { label: "Observability", value: "Sentry + PostHog" }
    ]
  }
];
