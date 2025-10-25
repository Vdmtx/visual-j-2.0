
export interface CompanyData {
  name: string;
  location: string;
  sector: string;
  description: string; // Adicionado do showcase
  language: string; // Adicionado do showcase
}

export interface BrandingOutput {
  marketAnalysis: string;
  brandStrategy: string;
  logos: {
    minimalist: string;
    conceptual: string;
  };
  banners: {
    feed: string;
    stories: string;
    desktop: string;
  };
}

export type AppState =
  | 'languageSelection' // Novo estado inicial para o seletor de idioma
  | 'landing' // Novo estado para a Landing Page
  | 'auth' // Novo estado para a tela de login/autenticação
  | 'dashboardGenerating' // Renomeado de 'brandingGenerating'
  | 'dashboard'; // Novo estado para o Dashboard (inclui continuousGeneration)

export interface GeneratedContent {
  id: string;
  type: 'text' | 'image';
  prompt: string;
  content: string; // Text or base64 image URL
  timestamp: Date;
  groundingUrls?: Array<{ uri: string; title?: string }>;
  isError?: boolean;
}

export interface Language {
  code: string;
  name: string;
  flag: string;
}