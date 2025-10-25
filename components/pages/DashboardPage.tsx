
import React from 'react';
import { GeneratedContent, CompanyData, BrandingOutput } from '../../types';
import ChatInterface from '../core/ChatInterface';
import ContinuousGenerationPanel from '../core/ContinuousGenerationPanel';
import { VISUAL_JA_COLORS, SUPPORTED_LANGUAGES } from '../../constants'; // Adicionado SUPPORTED_LANGUAGES

interface DashboardPageProps {
  generatedHistory: GeneratedContent[];
  mainPrompt: string;
  onMainPromptChange: (prompt: string) => void;
  positivePrompt: string;
  onPositivePromptChange: (prompt: string) => void;
  negativePrompt: string;
  onNegativePromptChange: (prompt: string) => void;
  onGenerate: () => void;
  onImageUpload: (base64: string, mimeType: string) => void;
  uploadedImage: { base64: string; mimeType: string } | null;
  isLoading: boolean;
  imageAspectRatio: '1:1' | '3:4' | '4:3' | '9:16' | '16:9';
  onImageAspectRatioChange: (ratio: '1:1' | '3:4' | '4:3' | '9:16' | '16:9') => void;
  companyData: CompanyData | null;
  brandingOutput: BrandingOutput | null;
}

const DashboardPage: React.FC<DashboardPageProps> = ({
  generatedHistory,
  mainPrompt,
  onMainPromptChange,
  positivePrompt,
  onPositivePromptChange,
  negativePrompt,
  onNegativePromptChange,
  onGenerate,
  onImageUpload,
  uploadedImage,
  isLoading,
  imageAspectRatio,
  onImageAspectRatioChange,
  companyData,
  brandingOutput,
}) => {
  const handleDownloadZip = () => {
    alert('Funcionalidade de download em ZIP não implementada. (Simulado)');
  };

  // Encontra o objeto de idioma correspondente ao código selecionado
  const selectedLang = companyData
    ? SUPPORTED_LANGUAGES.find(lang => lang.code === companyData.language)
    : undefined;

  return (
    <div className="flex-1 flex flex-col" style={{ backgroundColor: VISUAL_JA_COLORS.gradientFrom }}>
      <div className="p-6 md:p-8" style={{ backgroundColor: VISUAL_JA_COLORS.gradientTo }}>
        <h2 className="text-3xl font-bold mb-4" style={{ color: VISUAL_JA_COLORS.primary }}>🚀 Dashboard - Gerador de Pacotes</h2>
        <p className="text-lg mb-6" style={{ color: VISUAL_JA_COLORS.textSecondary }}>
          Olá, {companyData?.name || 'usuário'}! Bem-vindo ao seu espaço de branding. Aqui você pode gerar e refinar seu conteúdo.
        </p>

        {companyData && (
          <div className="mb-6 p-4 rounded-lg" style={{ backgroundColor: VISUAL_JA_COLORS.tertiary, border: `1px solid ${VISUAL_JA_COLORS.border}` }}>
            <h3 className="text-xl font-semibold mb-2" style={{ color: VISUAL_JA_COLORS.textPrimary }}>Informações da Empresa:</h3>
            <p className="text-sm" style={{ color: VISUAL_JA_COLORS.textSecondary }}>
              <span className="font-medium" style={{ color: VISUAL_JA_COLORS.primary }}>Nome:</span> {companyData.name}
            </p>
            <p className="text-sm" style={{ color: VISUAL_JA_COLORS.textSecondary }}>
              <span className="font-medium" style={{ color: VISUAL_JA_COLORS.primary }}>Localização:</span> {companyData.location}
            </p>
            <p className="text-sm" style={{ color: VISUAL_JA_COLORS.textSecondary }}>
              <span className="font-medium" style={{ color: VISUAL_JA_COLORS.primary }}>Setor:</span> {companyData.sector}
            </p>
            {companyData.description && (
              <p className="text-sm" style={{ color: VISUAL_JA_COLORS.textSecondary }}>
                <span className="font-medium" style={{ color: VISUAL_JA_COLORS.primary }}>Descrição:</span> {companyData.description}
              </p>
            )}
            <p className="text-sm" style={{ color: VISUAL_JA_COLORS.textSecondary }}>
              <span className="font-medium" style={{ color: VISUAL_JA_COLORS.primary }}>Idioma:</span> {selectedLang ? `${selectedLang.name} ${selectedLang.flag}` : companyData.language}
            </p>
          </div>
        )}

        {brandingOutput && (
          <div className="mb-6">
            <h3 className="text-xl font-semibold mb-3" style={{ color: VISUAL_JA_COLORS.textPrimary }}>Conteúdo Inicial Gerado:</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Simplified display for branding output, full content is in chat history */}
              <div className="p-3 rounded-lg" style={{ backgroundColor: VISUAL_JA_COLORS.tertiary, border: `1px solid ${VISUAL_JA_COLORS.border}` }}>
                <h4 className="font-semibold" style={{ color: VISUAL_JA_COLORS.primary }}>Análise & Estratégia</h4>
                <p className="text-xs mt-1" style={{ color: VISUAL_JA_COLORS.textSecondary }}>Documentos completos gerados.</p>
              </div>
              <div className="p-3 rounded-lg" style={{ backgroundColor: VISUAL_JA_COLORS.tertiary, border: `1px solid ${VISUAL_JA_COLORS.border}` }}>
                <h4 className="font-semibold" style={{ color: VISUAL_JA_COLORS.primary }}>Logotipos</h4>
                <p className="text-xs mt-1" style={{ color: VISUAL_JA_COLORS.textSecondary }}>Minimalista e conceitual.</p>
              </div>
              <div className="p-3 rounded-lg" style={{ backgroundColor: VISUAL_JA_COLORS.tertiary, border: `1px solid ${VISUAL_JA_COLORS.border}` }}>
                <h4 className="font-semibold" style={{ color: VISUAL_JA_COLORS.primary }}>Banners</h4>
                <p className="text-xs mt-1" style={{ color: VISUAL_JA_COLORS.textSecondary }}>Feed, Stories e Desktop.</p>
              </div>
            </div>
          </div>
        )}

        <button
          onClick={handleDownloadZip}
          className="py-3 px-6 rounded-full text-lg font-bold transition duration-300 ease-in-out flex items-center justify-center mb-6"
          style={{ background: `linear-gradient(90deg, ${VISUAL_JA_COLORS.primary}, ${VISUAL_JA_COLORS.primary})`, color: VISUAL_JA_COLORS.textPrimary, boxShadow: `0 4px 15px ${VISUAL_JA_COLORS.primary}40` }}
        >
          📦 Gerar Pacote Completo (ZIP)
        </button>
      </div>

      <ChatInterface history={generatedHistory} />

      <ContinuousGenerationPanel
        mainPrompt={mainPrompt}
        onMainPromptChange={onMainPromptChange}
        positivePrompt={positivePrompt}
        onPositivePromptChange={onPositivePromptChange}
        negativePrompt={negativePrompt}
        onNegativePromptChange={onNegativePromptChange}
        onGenerate={onGenerate}
        onImageUpload={onImageUpload}
        uploadedImage={uploadedImage}
        isLoading={isLoading}
        aspectRatio={imageAspectRatio}
        onAspectRatioChange={onImageAspectRatioChange}
        companyData={companyData}
        brandingOutput={brandingOutput}
      />
    </div>
  );
};

export default DashboardPage;
