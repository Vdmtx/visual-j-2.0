
export const VISUAL_JA_COLORS = {
  primary: '#06B6D4', // Cyan (Destaque)
  secondary: '#1A1D20', // Cinza escuro (Fundo Principal - aproximado de slate-900)
  tertiary: '#292B2E', // Cinza médio (aproximado de slate-800, para gradientes)
  textPrimary: '#FFFFFF', // Branco (Texto Principal)
  textSecondary: '#CBD5E1', // Cinza claro (slate-300 - Texto Secundário)
  border: '#334155', // Cinza escuro (slate-700 - Bordas)
  inputBg: '#2D3748', // Cor de fundo para inputs
  gradientFrom: '#1a202c', // Mais escuro para gradiente de fundo
  gradientTo: '#2d3748', // Menos escuro para gradiente de fundo
};

export const DEFAULT_POSITIVE_PROMPT = `professional, high quality, modern Visual Já palette, dynamic lighting, sharp focus, cinematic`;
export const DEFAULT_NEGATIVE_PROMPT = `text, letters, typography, words, watermark, signature, blurry, distorted, low quality, oversaturated, neon colors, cartoon, poorly drawn`;

export const WELCOME_MESSAGE = `
🎉 **Bem-vindo(a) ao Visual Já Nexus!**

Sou seu assistente de branding e marketing visual com IA. Minha missão é transformar suas ideias em realidade, desde análises de mercado até logotipos e banners impactantes.

Para começar, por favor, me forneça algumas informações básicas sobre sua empresa.
`;

export const INTRO_MESSAGE = `
## Olá! Sou o Visual Já Nexus 🚀

Para criar seu pacote de branding, preciso de algumas informações.
Por favor, preencha os campos abaixo:

Após receber os dados, gero automaticamente para você:
✅ Análise de Mercado Detalhada
✅ Estratégia de Marca Completa
✅ Logotipos Exclusivos com Paleta Moderna
✅ Banners Publicitários Impactantes para suas campanhas
✅ E uma interface de geração contínua para refinar tudo!
`;

// Landing Page Content
export const HERO_SECTION_CONTENT = {
  title: "Seu Branding de Elite",
  description: "Análise estratégica, identidade visual profissional e plano de mídia completo. Tudo que você precisa para dominar seu nicho de mercado.",
  ctaPrimary: "Gerar Agora",
  ctaSecondary: "Saiba Mais",
};

export const SERVICES_SECTION_CONTENT = {
  title: "O Que Você Recebe",
  pillars: [
    {
      icon: "📊",
      heading: "Análise Estratégica",
      items: [
        "Análise profunda de nicho e mercado",
        "Estudo de público-alvo detalhado",
        "Análise de 3 principais concorrentes",
        "Matriz SWOT completa",
        "Tendências do setor em sua região",
      ],
    },
    {
      icon: "📱",
      heading: "Plano de Mídia",
      items: [
        "Canais prioritários definidos",
        "Tipos de conteúdo recomendados",
        "Calendário de conteúdo sugerido",
        "KPIs de sucesso definidos",
        "Roteiro de validação de mercado",
      ],
    },
    {
      icon: "🎨",
      heading: "Identidade Visual",
      items: [
        "Logotipo profissional",
        "Banner 1:1 (feed)",
        "Banner 9:16 (stories/reels)",
        "Banner 4:5 (anúncios)",
        "Paleta de cores profissional",
      ],
    },
  ],
};

export const PROCESS_SECTION_CONTENT = {
  title: "Como Funciona - 4 Etapas",
  steps: [
    {
      num: "01",
      heading: "Coleta de Dados",
      description: "Você nos fornece informações sobre sua empresa, localização e referências visuais.",
    },
    {
      num: "02",
      heading: "Análise Profunda",
      description: "Realizamos análise de mercado, concorrência e tendências do seu setor.",
    },
    {
      num: "03",
      heading: "Criação Visual",
      description: "Geramos logotipo e banners profissionais alinhados com sua estratégia.",
    },
    {
      num: "04",
      heading: "Entrega Completa",
      description: "Você recebe todo o pacote pronto para implementação em suas redes.",
    },
  ],
};

export const DELIVERY_SECTION_CONTENT = {
  title: "Seu Pacote Completo",
  subtitle: "Tudo Pronto para Usar",
  summary: "Você receberá um pacote completo e profissional contendo:",
  items: [
    "Análise Estratégica em dois idiomas",
    "Plano de Mídia e Conteúdo detalhado",
    "Logotipo em alta resolução",
    "Banners para todas as plataformas",
    "Paleta de cores definida",
    "Pronto para implementação imediata",
  ],
  includedComponents: [
    {
      heading: "Análise Estratégica",
      description: "Documento completo com análise de nicho, público-alvo, concorrência e SWOT.",
    },
    {
      heading: "Plano de Mídia",
      description: "Estratégia de conteúdo, canais prioritários e KPIs de sucesso.",
    },
    {
      heading: "Identidade Visual",
      description: "Logotipo profissional e banners em múltiplos formatos.",
    },
  ],
};

export const FOOTER_CONTENT = {
  tagline: "Consultor de branding de elite, especializado em identidade visual e estratégia de mercado.",
  navigation: {
    heading: "Navegação",
    links: [
      { text: "Serviços", href: "#services" },
      { text: "Processo", href: "#process" },
      { text: "Entrega", href: "#delivery" },
      { text: "Começar", href: "#start-form" },
    ],
  },
  resources: {
    heading: "Recursos",
    links: [
      { text: "Blog", href: "#" },
      { text: "Contato", href: "#" },
      { text: "Fale Conosco", href: "#" },
    ],
  },
  contact: {
    heading: "Contato",
    text: "Pronto para transformar seu branding?",
    button: "Fale Conosco",
  },
  info: "desenvolvido por vdmtx - design gráfico e soluções em inteligencia artificial - 2025",
};


export const MARKET_ANALYSIS_PROMPT = (companyName: string, location: string, sector: string, keywords: string) => `
Gere uma análise de mercado completa e de fácil compreensão para a empresa "${companyName}" localizada em "${location}", no setor de "${sector}", com as palavras-chave: "${keywords}". Use uma linguagem clara e objetiva. Inclua as seguintes seções com títulos e bullet points:
- **Contexto do Setor**: Explique o cenário atual do setor em ${location}.
- **Público-Alvo**: Descreva o perfil psicográfico do público-alvo principal, com seus interesses e dores.
- **Concorrentes Chave**: Liste 5 principais concorrentes (fictícios se necessário, mas realistas para o contexto), destacando seus pontos fortes.
- **Oportunidades de Diferenciação**: Identifique o que pode tornar "${companyName}" única no mercado.
- **Insights Acionáveis**: Apresente 7 insights práticos que a empresa pode usar para crescer.
`;

export const BRAND_STRATEGY_PROMPT = (companyName: string) => `
Desenvolva uma estratégia de marca detalhada e prática para "${companyName}". Use uma linguagem direta e organize as informações com títulos e bullet points para facilitar a leitura. Inclua:
- **Análise SWOT Expandida**: Uma matriz SWOT (Forças, Fraquezas, Oportunidades, Ameaças) com detalhes sobre cada ponto.
- **Proposta de Valor Única (UVP)**: Uma frase clara que explica o principal benefício que "${companyName}" oferece aos seus clientes.
- **Personalidade da Marca**: Descreva 5 traços de personalidade que definem a marca "${companyName}" (ex: inovadora, amigável, luxuosa).
- **Estratégia de Tráfego Pago por Canal**: Exemplos de canais de marketing digital (ex: Google Ads, Meta Ads) e como "${companyName}" pode usá-los, com ideias de abordagem.
- **Orçamento Mensal Sugerido**: Cenários de orçamento (ex: R$3k, R$5k, R$10k) e o que cada um pode proporcionar em termos de alcance.
- **Roadmap Trimestral**: Um plano de ação para os próximos três meses, com marcos e ações concretas para o desenvolvimento da marca.
`;

export const LOGO_MINIMALIST_PROMPT = (companyName: string) => `Minimalist logo icon for ${companyName}. Use a modern palette: ${VISUAL_JA_COLORS.primary} primary, ${VISUAL_JA_COLORS.secondary} secondary, ${VISUAL_JA_COLORS.textPrimary} accent. Clean geometric design, vector style, white background. NO text or letters in the image.`;
export const LOGO_CONCEPTUAL_PROMPT = (companyName: string, sector: string) => `Conceptual brand symbol for ${companyName} in ${sector}. Abstract representation using a modern gradient from ${VISUAL_JA_COLORS.primary} to ${VISUAL_JA_COLORS.secondary} with ${VISUAL_JA_COLORS.textPrimary} highlights. Bold, memorable, white background. NO text in the image.`;

export const BANNER_FEED_PROMPT = (companyName: string) => `Commercial banner for ${companyName}. Modern palette: ${VISUAL_JA_COLORS.primary} dominant, ${VISUAL_JA_COLORS.secondary} accents, ${VISUAL_JA_COLORS.textPrimary} dark areas. Square 1:1 format. Professional photography. Clear text space. NO embedded text or words in the image.`;
export const BANNER_STORIES_PROMPT = (companyName: string) => `Vertical banner for ${companyName}. Modern gradient top ${VISUAL_JA_COLORS.primary} to ${VISUAL_JA_COLORS.secondary}. Mobile-first design. 9:16 ratio. Text zones top/bottom thirds. NO text or words in the image.`;
export const BANNER_DESKTOP_PROMPT = (companyName: string) => `Hero banner for ${companyName}. Modern harmony: ${VISUAL_JA_COLORS.primary} primary, ${VISUAL_JA_COLORS.textPrimary} highlights. Cinematic 16:9. Left-aligned text space. NO embedded text or words in the image.`;

export const END_SESSION_MESSAGE = (totalGenerations: number, sessionTimeMinutes: number) => `
## Projeto Concluído com Sucesso! 🌟

### Resumo da Sessão:
- Total de gerações: ${totalGenerations}
- Tempo de sessão: ${sessionTimeMinutes.toFixed(2)} minutos

### Arquivos Gerados:
✅ Análise de Mercado
✅ Estratégia de Marca
✅ Logomarcas
✅ Banners
✅ Variações (se aplicável)

💾 Sessão salva automaticamente (simulado)

🔄 **Interface permanece ativa!**
Você pode continuar gerando novas versões com os campos disponíveis no painel abaixo.

Obrigado por usar o Visual Já Nexus!
[www.vdmtx.com.br](https://www.vdmtx.com.br)
`;

export interface Language {
  code: string;
  name: string;
  flag: string;
}

export const SUPPORTED_LANGUAGES: Language[] = [
  { code: 'pt-BR', name: 'Português (Brasil)', flag: '🇧🇷' },
  { code: 'en-US', name: 'English (USA)', flag: '🇺🇸' },
  { code: 'es-ES', name: 'Español (Espanhol)', flag: '🇪🇸' },
  { code: 'fr-FR', name: 'Français (França)', flag: '🇫🇷' },
  { code: 'de-DE', name: 'Deutsch (Alemanha)', flag: '🇩🇪' },
  { code: 'ja-JP', name: '日本語 (Japonês)', flag: '🇯🇵' },
  { code: 'ru-RU', name: 'Русский (Russo)', flag: '🇷🇺' },
  { code: 'tl-PH', name: 'Tagalog (Filipinas)', flag: '🇵🇭' },
  { code: 'ceb-PH', name: 'Cebuano (Filipinas)', flag: '🇵🇭' }, // Cebuano often uses PH flag
  { code: 'ko-KR', name: '한국어 (Coreano)', flag: '🇰🇷' },
];