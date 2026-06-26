export interface Project {
  id: string;
  createdAt: Date;
  
  // Identidade
  identity: {
    name: string;
    slogan: string;
    category: string;
    shortDescription: string;
    fullDescription: string;
  };
  
  // Resumo
  summary: {
    problem: string;
    targetAudience: string;
    differential: string;
    howItWorks: string;
    benefits: string[];
  };
  
  // Mercado
  market: {
    competitors: string[];
    strengths: string[];
    weaknesses: string[];
    opportunities: string[];
    risks: string[];
    growthPotential: string;
  };
  
  // Desenvolvimento
  development: {
    technologies: string[];
    languages: string[];
    frameworks: string[];
    database: string;
    apis: string[];
    architecture: string;
  };
  
  // Roadmap
  roadmap: {
    mvp: string[];
    futureFeatures: string[];
    developmentOrder: string[];
    estimatedTime: string;
  };
  
  // Monetização
  monetization: {
    subscription: string;
    freePlan: string;
    inAppPurchases: string;
    advertising: string;
    oneTimeSale: string;
    licensing: string;
    marketplace: string;
    otherIdeas: string[];
  };
  
  // Branding
  branding: {
    logoSuggestion: string;
    colorPalette: string[];
    typography: string;
    visualStyle: string;
    brandIdentity: string;
  };
  
  // Marketing
  marketing: {
    launchStrategy: string;
    domainName: string;
    tiktokIdeas: string[];
    instagramIdeas: string[];
    youtubeIdeas: string[];
    growthStrategy: string;
    seoStrategy: string;
  };
  
  // Financeiro
  financial: {
    estimatedCost: string;
    complexity: string;
    developmentTime: string;
    teamNeeded: string[];
    successChance: string;
    scalability: string;
  };
  
  // Inteligência Artificial - Notas
  aiScores: {
    originality: { score: number; reason: string };
    profitPotential: { score: number; reason: string };
    developmentEase: { score: number; reason: string };
    scalability: { score: number; reason: string };
    viralPotential: { score: number; reason: string };
    innovation: { score: number; reason: string };
  };
  
  // Extras
  extras: {
    availableDomains: string[];
    domainExtensions: string[];
    mascotIdeas: string[];
    alternativeSlogans: string[];
    appName: string;
    companyName: string;
  };
}

export interface ProjectFilters {
  difficulty?: 'beginner' | 'intermediate' | 'advanced';
  timeAvailable?: '1week' | '1month' | '3months' | '6months' | '1year';
  budget?: 'low' | 'medium' | 'high';
  category?: string;
  platform?: ('web' | 'android' | 'ios' | 'windows' | 'linux' | 'macos')[];
  useAI?: boolean;
  teamSize?: 'individual' | 'small' | 'large';
}
