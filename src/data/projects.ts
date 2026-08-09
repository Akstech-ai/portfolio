import { Project } from '../types';

export const projectsData: Project[] = [
  {
    id: "ai-rag-system",
    title: "AI RAG System",
    description: "Production Retrieval-Augmented Generation system with grounded responses and multi-provider failover.",
    longDescription: "A production-grade Retrieval-Augmented Generation (RAG) system engineered for high reliability, grounded model responses, and continuous availability across multi-provider LLM infrastructure.",
    problemSolved: "Single-provider LLM pipelines frequently suffer from rate limits, outage downtime, and ungrounded hallucinations. This system addresses reliability by employing multi-provider fallbacks, vector retrieval validation, and cached fallback responses.",
    technologiesUsed: ["TypeScript", "Node.js", "Express", "Vector DB", "Gemini API", "Railway", "Vercel"],
    challenges: [
      {
        challenge: "LLM API provider rate limits and transient endpoint timeouts causing query failure.",
        solution: "Engineered multi-provider fallback design with automatic retry mechanisms and cached fallback response strategies."
      },
      {
        challenge: "Preventing ungrounded AI hallucinations in retrieval-augmented output.",
        solution: "Implemented strict document chunking, vector embedding similarity checks, and source citations verification."
      }
    ],
    architectureOverview: "Vercel React frontend querying a Railway-hosted Express backend with multi-provider vector retrieval and grounded response generation.",
    category: "AI Systems",
    tags: ["TypeScript", "RAG", "Vector DB", "Gemini API", "Railway", "Vercel"],
    githubUrl: "https://github.com/Aryan-dev017/rag-qa-agent",
    featured: true,
    macPath: "~/projects/rag-qa-agent/src/ragEngine.ts",
    codeSnippet: {
      filename: "ragEngine.ts",
      language: "typescript",
      code: `export async function executeGroundedRAGQuery(query: string) {
  // 1. Vector retrieval & source document chunking
  const contextChunks = await retrieveVectorChunks(query);
  
  // 2. Multi-provider execution with fallback strategy
  try {
    return await queryPrimaryLLMProvider(query, contextChunks);
  } catch (error) {
    console.warn("Primary provider failed. Invoking fallback provider...");
    return await querySecondaryLLMProvider(query, contextChunks);
  }
}`
    },
    screenshotUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
    highlights: [
      "Document ingestion",
      "Chunking",
      "Embeddings",
      "Vector retrieval",
      "Grounded generation",
      "Source citations",
      "Multi-provider fallback",
      "Cached fallback responses",
      "Production incident documentation",
      "Railway deployment",
      "Vercel frontend"
    ],
    stats: [
      { label: "Architecture", value: "Multi-Provider Failover" },
      { label: "Backend Host", value: "Railway" },
      { label: "Frontend Host", value: "Vercel" }
    ]
  },
  {
    id: "fitpulse",
    title: "FitPulse",
    description: "AI-powered workout and meal planning system using constrained generation and output validation.",
    longDescription: "FitPulse delivers personalized, AI-driven fitness and nutrition regimens enforced by runtime guardrails, JSON schema constraints, and output validation.",
    problemSolved: "Unvalidated LLM outputs for health & fitness can produce unsafe or unparseable recommendations. FitPulse guarantees schema compliance using constrained generation and strict validation rules.",
    technologiesUsed: ["Next.js", "TypeScript", "Gemini API", "Firebase", "Tailwind CSS"],
    challenges: [
      {
        challenge: "Inconsistent LLM JSON structure for dietary and exercise macro planning.",
        solution: "Applied Gemini API constrained generation with runtime schema validation and automated sanitization guardrails."
      }
    ],
    architectureOverview: "Next.js application integrated with Gemini API for constrained workout/meal generation and Firebase for user persistence.",
    category: "AI Health",
    tags: ["Next.js", "Gemini API", "Firebase", "TypeScript", "Output Validation"],
    liveUrl: "https://studio-five-pink-78.vercel.app",
    featured: true,
    macPath: "~/projects/fitpulse/src/generators/workoutPlan.ts",
    codeSnippet: {
      filename: "workoutPlan.ts",
      language: "typescript",
      code: `export async function generateValidatedWorkoutPlan(userProfile: UserHealthProfile) {
  const prompt = constructConstrainedPrompt(userProfile);
  const rawOutput = await callGeminiAPI(prompt);
  
  // Enforce output validation & guardrails
  const validatedPlan = validateSchemaGuardrails(rawOutput);
  return validatedPlan;
}`
    },
    screenshotUrl: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1200&q=80",
    highlights: [
      "Personalized workout plans",
      "Meal planning",
      "Guardrails",
      "Output validation",
      "Gemini API",
      "Firebase",
      "Next.js"
    ],
    stats: [
      { label: "Generation", value: "Constrained & Validated" },
      { label: "Platform", value: "Next.js + Firebase" },
      { label: "Status", value: "Production Live" }
    ]
  },
  {
    id: "devconnect",
    title: "DevConnect",
    description: "Real-time developer networking platform with AI-assisted profiles and secure data isolation.",
    longDescription: "A developer networking and collaboration platform featuring sub-second real-time messaging, tech stack matching, and Supabase Row Level Security (RLS) data isolation.",
    problemSolved: "Ensuring instant chat delivery and strict data privacy between users across dynamic matching channels.",
    technologiesUsed: ["Next.js", "TypeScript", "Supabase Realtime", "Gemini API", "Tailwind CSS"],
    challenges: [
      {
        challenge: "Maintaining secure multi-tenant data isolation for private developer messages.",
        solution: "Enforced database-level Row Level Security (RLS) policies on Supabase tables to prevent cross-account leaks."
      }
    ],
    architectureOverview: "Next.js frontend connected to Supabase Realtime subscriptions with Gemini API integration for stack matching.",
    category: "Full Stack",
    tags: ["Next.js", "TypeScript", "Supabase", "Realtime", "Gemini API"],
    githubUrl: "https://github.com/Aryan-dev017/devconnect--2-",
    liveUrl: "https://devconnect-2.vercel.app",
    featured: true,
    macPath: "~/projects/devconnect/src/services/messaging.ts",
    codeSnippet: {
      filename: "messaging.ts",
      language: "typescript",
      code: `export function subscribeToRealtimeChat(channelId: string, onMessage: (msg: ChatMessage) => void) {
  return supabase
    .channel(\`chat:\${channelId}\`)
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages' }, payload => {
      onMessage(payload.new as ChatMessage);
    })
    .subscribe();
}`
    },
    screenshotUrl: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
    highlights: [
      "Realtime messaging",
      "Supabase Realtime",
      "Tech stack matching",
      "Gemini integration",
      "Delivery status indicators",
      "Database-level RLS"
    ],
    stats: [
      { label: "Realtime", value: "Supabase Subscriptions" },
      { label: "Security", value: "Database-level RLS" },
      { label: "Deployment", value: "Vercel" }
    ]
  }
];
