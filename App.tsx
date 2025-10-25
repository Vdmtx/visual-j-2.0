
import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  AppState,
  CompanyData,
  BrandingOutput,
  GeneratedContent,
  // Coordinates foi removido: Geolocalização não é mais necessária
  Language,
} from './types';
import {
  DEFAULT_POSITIVE_PROMPT,
  DEFAULT_NEGATIVE_PROMPT,
  MARKET_ANALYSIS_PROMPT,
  BRAND_STRATEGY_PROMPT,
  LOGO_MINIMALIST_PROMPT,
  LOGO_CONCEPTUAL_PROMPT,
  BANNER_FEED_PROMPT,
  BANNER_STORIES_PROMPT,
  BANNER_DESKTOP_PROMPT,
  VISUAL_JA_COLORS,
  // WELCOME_MESSAGE, // Não usado diretamente aqui, mas mantido em constantes
  END_SESSION_MESSAGE,
  SUPPORTED_LANGUAGES,
} from './constants';
import {
  generateTextContent,
  generateImage,
  analyzeImage,
  editImage,
} from './services/geminiService';

// Importa novos componentes
import LanguageSelector from './components/core/LanguageSelector';
import LandingPage from './components/pages/LandingPage';
import LoginPage from './components/pages/LoginPage';
import DashboardPage from './components/pages/DashboardPage';
import LoadingSpinner from './components/common/LoadingSpinner';

function App() {
  const [currentPage, setCurrentPage] = useState<AppState>('languageSelection');
  const [companyData, setCompanyData] = useState<CompanyData | null>(null);
  const [brandingOutput, setBrandingOutput] = useState<BrandingOutput | null>(null);
  const [mainPrompt, setMainPrompt] = useState<string>('');
  const [positivePrompt, setPositivePrompt] = useState<string>(DEFAULT_POSITIVE_PROMPT);
  const [negativePrompt, setNegativePrompt] = useState<string>(DEFAULT_NEGATIVE_PROMPT);
  const [uploadedImage, setUploadedImage] = useState<{ base64: string; mimeType: string } | null>(null);
  const [generatedHistory, setGeneratedHistory] = useState<GeneratedContent[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // REMOVIDO: userLocation não é mais necessário
  const [imageAspectRatio, setImageAspectRatio] = useState<'1:1' | '3:4' | '4:3' | '9:16' | '16:9'>('1:1');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState<Language>(SUPPORTED_LANGUAGES[0]);

  const sessionStartTime = useRef(Date.now());
  const generationCount = useRef(0);
  const lastGeneratedPrompt = useRef<string | null>(null);
  // REMOVIDO: lastGeneratedImage não é usado para regeneração e foi removido
  // const lastGeneratedImage = useRef<string | null>(null);

  const addGenerationToHistory = useCallback(
    (item: Omit<GeneratedContent, 'id' | 'timestamp'>) => {
      setGeneratedHistory((prev) => [
        ...prev,
        { ...item, id: Date.now().toString(), timestamp: new Date() },
      ]);
      generationCount.current += 1;
    },
    [],
  );

  // REMOVIDO: A função requestGeolocation e sua chamada useEffect foram removidas, pois a geolocalização não é mais necessária.
  /*
  const requestGeolocation = useCallback(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
        },
        (err) => {
          console.warn(`ERROR(${err.code}): ${err.message}`);
          setError('Não foi possível obter sua localização para o Maps Grounding.');
        },
        { enableHighAccuracy: false, timeout: 5000, maximumAge: 0 },
      );
    } else {
      setError('Geolocalização não é suportada pelo seu navegador.');
    }
  }, []);

  useEffect(() => {
    requestGeolocation();
  }, [requestGeolocation]);
  */

  const handleGenerateContent = useCallback(async (currentPrompt: string) => {
    try {
      if (uploadedImage) {
        const isAnalysis = currentPrompt.toLowerCase().includes('analisar') || currentPrompt.toLowerCase().includes('descrever');
        if (isAnalysis) {
          const analysisResult = await analyzeImage(
            uploadedImage.base64,
            uploadedImage.mimeType,
            currentPrompt,
          );
          addGenerationToHistory({
            type: 'text',
            prompt: currentPrompt,
            content: `✅ Análise de Imagem Concluída!\n\n${analysisResult}`,
          });
        } else {
          const editedImage = await editImage(
            uploadedImage.base64,
            uploadedImage.mimeType,
            currentPrompt,
          );
          addGenerationToHistory({
            type: 'image',
            prompt: currentPrompt,
            content: editedImage,
          });
          // REMOVIDO: lastGeneratedImage.current = editedImage;
          setUploadedImage(null);
        }
      } else if (currentPrompt.toLowerCase().includes('gerar imagem') || currentPrompt.toLowerCase().includes('criar imagem')) {
        const generatedImg = await generateImage(
          currentPrompt.replace(/gerar imagem de |criar imagem de /i, '').trim(),
          positivePrompt,
          negativePrompt,
          imageAspectRatio,
        );
        addGenerationToHistory({
          type: 'image',
          prompt: currentPrompt,
          content: generatedImg,
        });
        // REMOVIDO: lastGeneratedImage.current = generatedImg;
      } else {
        // userLocation REMOVIDO: O parâmetro userLocation foi removido de generateTextContent, pois não é mais usado
        const { text, groundingUrls } = await generateTextContent(
          currentPrompt,
          'gemini-2.5-flash',
          undefined,
        );
        addGenerationToHistory({
          type: 'text',
          prompt: currentPrompt,
          content: text,
          groundingUrls: groundingUrls,
        });
      }
    } catch (e: any) {
      console.error('Continuous generation failed:', e);
      setError(e.message || 'Erro na geração contínua.');
      addGenerationToHistory({
        type: 'text',
        prompt: currentPrompt,
        content: `❌ Ocorreu um erro: ${e.message}.`,
        isError: true,
      });
    }
  }, [addGenerationToHistory, uploadedImage, positivePrompt, negativePrompt, imageAspectRatio]); // userLocation removido das dependências

  const handleContinuousGenerate = useCallback(async () => {
    if (!mainPrompt.trim()) {
      alert('Por favor, digite um prompt.');
      return;
    }

    setIsLoading(true);
    setError(null);

    // Lógica de manipulação de comandos (regenerar, variação, lote, vdmtx, salvar)
    if (mainPrompt.startsWith('/')) {
      if (mainPrompt === '/regenerar') {
        if (lastGeneratedPrompt.current) {
          setMainPrompt(lastGeneratedPrompt.current);
          await handleContinuousGenerate();
        } else {
          addGenerationToHistory({
            type: 'text',
            prompt: mainPrompt,
            content: 'Nenhuma geração anterior para regenerar.',
          });
        }
      } else if (mainPrompt === '/variação') {
        if (lastGeneratedPrompt.current) {
          const variationPrompt = `Crie uma variação sutil de: "${lastGeneratedPrompt.current}"`;
          setMainPrompt(variationPrompt);
          await handleContinuousGenerate();
        } else {
          addGenerationToHistory({
            type: 'text',
            prompt: mainPrompt,
            content: 'Nenhuma geração anterior para variar.',
          });
        }
      } else if (mainPrompt.startsWith('/lote ')) {
        const numStr = mainPrompt.split(' ')[1];
        const num = parseInt(numStr);
        if (num > 0 && num <= 5) {
          addGenerationToHistory({
            type: 'text',
            prompt: mainPrompt,
            content: `Gerando ${num} versões...`,
          });
          for (let i = 0; i < num; i++) {
            await handleGenerateContent(mainPrompt.replace('/lote ', ''));
          }
        } else {
          addGenerationToHistory({
            type: 'text',
            prompt: mainPrompt,
            content: 'Número de versões inválido para /lote. Use /lote [1-5].',
          });
        }
      } else if (mainPrompt === '/vdmtx') {
        setPositivePrompt(`${DEFAULT_POSITIVE_PROMPT}, enfatizando a paleta de cores moderna da Visual Já para um visual exclusivo e clean.`);
        addGenerationToHistory({
          type: 'text',
          prompt: mainPrompt,
          content: 'Paleta Visual Já enfatizada nos prompts positivos. Suas próximas gerações de imagem terão esse estilo.',
        });
      } else if (mainPrompt === '/salvar') {
        addGenerationToHistory({
          type: 'text',
          prompt: mainPrompt,
          content: 'Sessão salva (funcionalidade de salvamento real não implementada no lado do cliente).',
        });
      } else {
        addGenerationToHistory({
          type: 'text',
          prompt: mainPrompt,
          content: `Comando "${mainPrompt}" não reconhecido.`,
          isError: true,
        });
      }
      setIsLoading(false);
      setMainPrompt('');
      return;
    }

    await handleGenerateContent(mainPrompt);

    setIsLoading(false);
    lastGeneratedPrompt.current = mainPrompt;
    setMainPrompt('');
  }, [mainPrompt, addGenerationToHistory, handleGenerateContent, positivePrompt, imageAspectRatio, negativePrompt]);

  const handleStartBranding = useCallback(
    async (data: CompanyData) => {
      setCompanyData(data);
      setCurrentPage('dashboardGenerating');
      setIsLoading(true);
      setError(null);
      addGenerationToHistory({
        type: 'text',
        prompt: 'Iniciando processo de branding...',
        content: `Obrigado por fornecer os dados da sua empresa, **${data.name}**! Vamos começar a gerar seu pacote de branding.`,
      });

      try {
        const marketAnalysisPrompt = MARKET_ANALYSIS_PROMPT(data.name, data.location, data.sector, data.description);
        // userLocation REMOVIDO
        const marketAnalysisResult = await generateTextContent(marketAnalysisPrompt, 'gemini-2.5-pro');
        addGenerationToHistory({
          type: 'text',
          prompt: marketAnalysisPrompt,
          content: `✅ Análise de Mercado Concluída!\n\n${marketAnalysisResult.text}`,
          groundingUrls: marketAnalysisResult.groundingUrls,
        });

        const brandStrategyPrompt = BRAND_STRATEGY_PROMPT(data.name);
        // userLocation REMOVIDO
        const brandStrategyResult = await generateTextContent(brandStrategyPrompt, 'gemini-2.5-pro');
        addGenerationToHistory({
          type: 'text',
          prompt: brandStrategyPrompt,
          content: `✅ Estratégia de Marca Concluída!\n\n${brandStrategyResult.text}`,
          groundingUrls: brandStrategyResult.groundingUrls,
        });

        addGenerationToHistory({
          type: 'text',
          prompt: 'Gerando logomarcas...',
          content: '🎨 Gerando logomarcas (minimalista e conceitual)...',
        });
        const minimalistLogoPrompt = LOGO_MINIMALIST_PROMPT(data.name);
        const minimalistLogo = await generateImage(minimalistLogoPrompt);
        addGenerationToHistory({ type: 'image', prompt: minimalistLogoPrompt, content: minimalistLogo });
        // REMOVIDO: lastGeneratedImage.current = minimalistLogo;

        const conceptualLogoPrompt = LOGO_CONCEPTUAL_PROMPT(data.name, data.sector);
        const conceptualLogo = await generateImage(conceptualLogoPrompt);
        addGenerationToHistory({ type: 'image', prompt: conceptualLogoPrompt, content: conceptualLogo });
        // REMOVIDO: lastGeneratedImage.current = conceptualLogo;

        addGenerationToHistory({
          type: 'text',
          prompt: 'Gerando banners publicitários...',
          content: '🎨 Gerando banners publicitários (Feed, Stories, Desktop)...',
        });
        const bannerFeedPrompt = BANNER_FEED_PROMPT(data.name);
        const bannerFeed = await generateImage(bannerFeedPrompt, positivePrompt, negativePrompt, '1:1');
        addGenerationToHistory({ type: 'image', prompt: bannerFeedPrompt, content: bannerFeed });
        // REMOVIDO: lastGeneratedImage.current = bannerFeed;

        const bannerStoriesPrompt = BANNER_STORIES_PROMPT(data.name);
        const bannerStories = await generateImage(bannerStoriesPrompt, positivePrompt, negativePrompt, '9:16');
        addGenerationToHistory({ type: 'image', prompt: bannerStoriesPrompt, content: bannerStories });
        // REMOVIDO: lastGeneratedImage.current = bannerStories;

        const bannerDesktopPrompt = BANNER_DESKTOP_PROMPT(data.name);
        const bannerDesktop = await generateImage(bannerDesktopPrompt, positivePrompt, negativePrompt, '16:9');
        addGenerationToHistory({ type: 'image', prompt: bannerDesktopPrompt, content: bannerDesktop });
        // REMOVIDO: lastGeneratedImage.current = bannerDesktop;

        setBrandingOutput({
          marketAnalysis: marketAnalysisResult.text,
          brandStrategy: brandStrategyResult.text,
          logos: { minimalist: minimalistLogo, conceptual: conceptualLogo },
          banners: { feed: bannerFeed, stories: bannerStories, desktop: bannerDesktop },
        });

        addGenerationToHistory({
          type: 'text',
          prompt: 'Branding inicial concluído',
          content: '✅ Geração inicial de branding concluída! Agora você pode usar a interface de geração contínua abaixo para refinar e criar mais.',
        });
        setCurrentPage('dashboard');
      } catch (e: any) {
        console.error('Branding generation failed:', e);
        setError(e.message || 'Erro ao gerar o pacote de branding.');
        addGenerationToHistory({
          type: 'text',
          prompt: 'Erro na geração de branding',
          content: `❌ Ocorreu um erro durante a geração do pacote de branding: ${e.message}. Por favor, tente novamente.`,
          isError: true,
        });
        setCurrentPage('landing'); // Volta para a landing page em caso de erro
      } finally {
        setIsLoading(false);
      }
    },
    [addGenerationToHistory, positivePrompt, negativePrompt],
  );

  const handleImageUpload = useCallback(
    (base64: string, mimeType: string) => {
      setUploadedImage({ base64, mimeType });
      addGenerationToHistory({
        type: 'text',
        prompt: 'Upload de imagem',
        content: `**Imagem carregada com sucesso!** 🖼️ Você pode agora pedir para analisá-la (ex: "analisar esta imagem") ou editá-la (ex: "adicione um chapéu de sol a esta imagem").`,
      });
    },
    [addGenerationToHistory],
  );

  const calculateSessionDuration = () => {
    const durationMs = Date.now() - sessionStartTime.current;
    return durationMs / (1000 * 60); // minutos
  };

  const onLanguageSelect = useCallback((lang: Language) => {
    setSelectedLanguage(lang);
    setCurrentPage('landing'); // Move para a landing page após a seleção do idioma
  }, []);

  const onLoginSuccess = useCallback(() => {
    setIsAuthenticated(true);
    setCurrentPage('dashboard');
  }, []);

  const onStartFormSubmit = useCallback((data: CompanyData) => {
    setCompanyData(data);
    // Vai diretamente para o dashboard gerador conforme o novo fluxo
    handleStartBranding(data);
  }, [handleStartBranding]);

  return (
    <div className="min-h-screen flex flex-col" style={{ background: `linear-gradient(135deg, ${VISUAL_JA_COLORS.gradientFrom}, ${VISUAL_JA_COLORS.gradientTo})` }}>
      <header
        className="sticky top-0 z-10 w-full p-4 text-center shadow-lg"
        style={{ background: VISUAL_JA_COLORS.gradientFrom, color: VISUAL_JA_COLORS.textPrimary }}
      >
        <h1 className="text-3xl font-bold">Visual Já Nexus</h1>
        <p className="text-sm" style={{ color: VISUAL_JA_COLORS.textSecondary }}>
          Sistema Avançado de Branding e IA por VDMTX © 2025
        </p>
        {isAuthenticated && currentPage === 'dashboard' && (
          <button
            onClick={() => {
              const totalGenerations = generationCount.current;
              const sessionTime = calculateSessionDuration();
              addGenerationToHistory({
                type: 'text',
                prompt: 'Sessão Encerrada',
                content: END_SESSION_MESSAGE(totalGenerations, sessionTime),
              });
              setIsAuthenticated(false);
              setCurrentPage('landing');
              setGeneratedHistory([]); // Limpa o histórico de chat
              setCompanyData(null); // Limpa os dados da empresa
              setBrandingOutput(null); // Limpa o output de branding
              setMainPrompt('');
              setUploadedImage(null);
              generationCount.current = 0;
              sessionStartTime.current = Date.now();
            }}
            className="absolute right-4 top-4 py-1 px-3 rounded-full text-xs font-semibold"
            style={{ backgroundColor: VISUAL_JA_COLORS.primary, color: VISUAL_JA_COLORS.textPrimary }}
          >
            Sair/Encerrar Sessão
          </button>
        )}
      </header>

      <main className="flex-1 flex flex-col overflow-hidden">
        {currentPage === 'languageSelection' && (
          <LanguageSelector onLanguageSelect={onLanguageSelect} />
        )}

        {currentPage === 'landing' && (
          <LandingPage
            onStartFormSubmit={onStartFormSubmit}
            onLoginRequest={() => setCurrentPage('auth')}
            isAuthenticated={isAuthenticated}
            selectedLanguage={selectedLanguage}
          />
        )}

        {currentPage === 'auth' && (
          <LoginPage onLoginSuccess={onLoginSuccess} />
        )}

        {currentPage === 'dashboardGenerating' && (
          <div className="flex-grow flex items-center justify-center p-4 text-center">
            <LoadingSpinner />
            <p className="ml-4 text-lg" style={{ color: VISUAL_JA_COLORS.textPrimary }}>
              Estou gerando seu pacote de branding personalizado. Isso pode levar alguns momentos, pois a IA está criando conteúdo e imagens sob medida para você!
            </p>
          </div>
        )}

        {currentPage === 'dashboard' && isAuthenticated && (
          <DashboardPage
            generatedHistory={generatedHistory}
            mainPrompt={mainPrompt}
            onMainPromptChange={setMainPrompt}
            positivePrompt={positivePrompt}
            onPositivePromptChange={setPositivePrompt}
            negativePrompt={negativePrompt}
            onNegativePromptChange={setNegativePrompt}
            onGenerate={handleContinuousGenerate}
            onImageUpload={handleImageUpload}
            uploadedImage={uploadedImage}
            isLoading={isLoading}
            imageAspectRatio={imageAspectRatio}
            onImageAspectRatioChange={setImageAspectRatio}
            companyData={companyData}
            brandingOutput={brandingOutput}
          />
        )}

        {error && (
          <div
            className="p-4 bg-red-800 text-white text-center fixed top-16 left-0 right-0 z-50"
          >
            Erro: {error}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;