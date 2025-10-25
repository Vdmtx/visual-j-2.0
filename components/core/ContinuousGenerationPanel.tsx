


import React, { useState, useRef, useEffect } from 'react';
import { VISUAL_JA_COLORS, DEFAULT_POSITIVE_PROMPT, DEFAULT_NEGATIVE_PROMPT } from '../../constants'; // Updated import
import { fileToBase64, createDataURL } from '../../utils/imageUtils';
import LoadingSpinner from '../common/LoadingSpinner';

interface ContinuousGenerationPanelProps {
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
  aspectRatio: '1:1' | '3:4' | '4:3' | '9:16' | '16:9';
  onAspectRatioChange: (ratio: '1:1' | '3:4' | '4:3' | '9:16' | '16:9') => void;
}

const ContinuousGenerationPanel: React.FC<ContinuousGenerationPanelProps> = ({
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
  aspectRatio,
  onAspectRatioChange,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      try {
        const base64 = await fileToBase64(file);
        onImageUpload(base64, file.type);
        alert('Imagem enviada para análise/edição! Agora, use o prompt principal para instruir a IA.');
      } catch (error) {
        console.error('Error uploading image:', error);
        alert('Erro ao carregar imagem. Tente novamente.');
      }
    }
  };

  const handleGenerateClick = () => {
    onGenerate();
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && e.ctrlKey) {
      e.preventDefault();
      onGenerate();
    }
  };

  // Ensure default prompts are set if they are empty
  useEffect(() => {
    if (!positivePrompt) onPositivePromptChange(DEFAULT_POSITIVE_PROMPT);
    if (!negativePrompt) onNegativePromptChange(DEFAULT_NEGATIVE_PROMPT);
  }, [positivePrompt, negativePrompt, onPositivePromptChange, onNegativePromptChange]);


  return (
    <div
      className="fixed bottom-0 left-0 right-0 p-4 md:p-6 shadow-2xl z-50 transition-all duration-300"
      style={{ background: `linear-gradient(135deg, ${VISUAL_JA_COLORS.gradientTo}CC, ${VISUAL_JA_COLORS.gradientFrom}CC)` }}
    >
      <div className="max-w-4xl mx-auto">
        <h3 className="text-2xl font-bold mb-3" style={{ color: VISUAL_JA_COLORS.textPrimary }}>⚙️ Controle AI: Geração Contínua</h3>

        {uploadedImage && (
          <div className="mb-4 p-3 rounded-md flex items-center justify-between" style={{ backgroundColor: VISUAL_JA_COLORS.secondary }}>
            <div>
              <span className="text-sm italic" style={{ color: VISUAL_JA_COLORS.textPrimary }}>
                Imagem carregada. Seu próximo prompt pode ser para **analisar** ou **editar** esta imagem.
              </span>
              <p className="text-xs mt-1" style={{ color: VISUAL_JA_COLORS.textSecondary }}>
                (Ex: "analisar esta imagem", "adicione um óculos a esta pessoa")
              </p>
            </div>
            <img
              src={createDataURL(uploadedImage.base64, uploadedImage.mimeType)}
              alt="Uploaded for editing"
              className="h-10 w-10 object-cover rounded-md border"
              style={{ borderColor: VISUAL_JA_COLORS.primary }}
            />
          </div>
        )}

        <div className="p-4 rounded-lg mb-4" style={{ backgroundColor: VISUAL_JA_COLORS.secondary }}>
          <label htmlFor="mainPrompt" className="block text-base font-bold mb-2" style={{ color: VISUAL_JA_COLORS.textPrimary }}>📝 Prompt Principal:</label>
          <textarea
            id="mainPrompt"
            placeholder="Descreva sua visão para uma nova imagem (ex: 'criar imagem de um gato astronauta'), uma edição na imagem carregada (ex: 'adicione um chapéu à pessoa'), ou faça uma pergunta geral (ex: 'qual a capital do Brasil?')."
            className="w-full min-h-[100px] md:min-h-[80px] p-3 rounded-md border resize-y focus:outline-none focus:ring-2"
            style={{ backgroundColor: VISUAL_JA_COLORS.inputBg, borderColor: VISUAL_JA_COLORS.border, caretColor: VISUAL_JA_COLORS.primary, color: VISUAL_JA_COLORS.textPrimary }}
            value={mainPrompt}
            onChange={(e) => onMainPromptChange(e.target.value)}
            onKeyPress={handleKeyPress}
            disabled={isLoading}
          ></textarea>
          <p className="text-xs mt-1" style={{ color: VISUAL_JA_COLORS.textSecondary }}>Use este campo para todas as suas solicitações: criar, editar ou perguntar.</p>
          <p className="text-xs mt-1" style={{ color: VISUAL_JA_COLORS.textSecondary }}>Dica: Use `Ctrl + Enter` para gerar rapidamente!</p>
        </div>

        <div className="flex flex-col md:flex-row gap-4 mb-4">
          <div className="flex-1 p-3 rounded-lg" style={{ backgroundColor: VISUAL_JA_COLORS.secondary }}>
            <label htmlFor="positivePrompt" className="block text-sm font-semibold mb-1" style={{ color: VISUAL_JA_COLORS.primary }}>✨ Detalhes a incluir (apenas para imagens):</label>
            <input
              type="text"
              id="positivePrompt"
              placeholder="Ex: 'iluminação dramática, cores vibrantes, estilo foto-realista'"
              className="w-full p-2 rounded-md border focus:outline-none focus:ring-2"
              style={{ backgroundColor: VISUAL_JA_COLORS.inputBg, borderColor: VISUAL_JA_COLORS.border, caretColor: VISUAL_JA_COLORS.primary, color: VISUAL_JA_COLORS.textPrimary }}
              value={positivePrompt}
              onChange={(e) => onPositivePromptChange(e.target.value)}
              disabled={isLoading}
            />
            <p className="text-xs mt-1" style={{ color: VISUAL_JA_COLORS.textSecondary }}>Descreva o que você **quer** ver na sua geração de imagem.</p>
          </div>
          <div className="flex-1 p-3 rounded-lg" style={{ backgroundColor: VISUAL_JA_COLORS.secondary }}>
            <label htmlFor="negativePrompt" className="block text-sm font-semibold mb-1" style={{ color: VISUAL_JA_COLORS.primary }}>🚫 Detalhes a evitar (apenas para imagens):</label>
            <input
              type="text"
              id="negativePrompt"
              placeholder="Ex: 'elementos borrados, texto, cores distorcidas, baixa resolução'"
              className="w-full p-2 rounded-md border focus:outline-none focus:ring-2"
              style={{ backgroundColor: VISUAL_JA_COLORS.inputBg, borderColor: VISUAL_JA_COLORS.border, caretColor: VISUAL_JA_COLORS.primary, color: VISUAL_JA_COLORS.textPrimary }}
              value={negativePrompt}
              onChange={(e) => onNegativePromptChange(e.target.value)}
              disabled={isLoading}
            />
            <p className="text-xs mt-1" style={{ color: VISUAL_JA_COLORS.textSecondary }}>Descreva o que você **NÃO quer** ver na sua geração de imagem.</p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-4 mb-4">
          <div className="flex-1 p-3 rounded-lg" style={{ backgroundColor: VISUAL_JA_COLORS.secondary }}>
            <label htmlFor="aspectRatio" className="block text-sm font-semibold mb-1" style={{ color: VISUAL_JA_COLORS.textPrimary }}>Proporção da Imagem:</label>
            <select
              id="aspectRatio"
              className="w-full p-2 rounded-md border focus:outline-none focus:ring-2"
              style={{ backgroundColor: VISUAL_JA_COLORS.inputBg, borderColor: VISUAL_JA_COLORS.border, color: VISUAL_JA_COLORS.textPrimary }}
              value={aspectRatio}
              onChange={(e) => onAspectRatioChange(e.target.value as any)}
              disabled={isLoading}
            >
              <option value="1:1">1:1 (Quadrado) - Ideal para feed do Instagram</option>
              <option value="4:3">4:3 (Padrão) - Comum para fotos</option>
              <option value="3:4">3:4 (Retrato) - Comum para fotos verticais</option>
              <option value="16:9">16:9 (Paisagem) - Ideal para YouTube ou banners de desktop</option>
              <option value="9:16">9:16 (Stories) - Ideal para Stories do Instagram/TikTok</option>
            </select>
            <p className="text-xs mt-1" style={{ color: VISUAL_JA_COLORS.textSecondary }}>Selecione o formato da imagem que deseja gerar.</p>
          </div>
          <div className="flex-1 p-3 rounded-lg" style={{ backgroundColor: VISUAL_JA_COLORS.secondary }}>
            <label htmlFor="imageUpload" className="block text-sm font-semibold mb-1" style={{ color: VISUAL_JA_COLORS.textPrimary }}>Carregar Imagem para Análise/Edição:</label>
            <input
              type="file"
              id="imageUpload"
              accept="image/*"
              className="hidden"
              ref={fileInputRef}
              onChange={handleFileChange}
              disabled={isLoading}
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              className="w-full py-2 px-4 rounded-md font-semibold transition duration-200"
              style={{ backgroundColor: VISUAL_JA_COLORS.primary, color: VISUAL_JA_COLORS.textPrimary }}
              disabled={isLoading}
            >
              Escolher Arquivo
            </button>
            <p className="text-xs mt-1" style={{ color: VISUAL_JA_COLORS.textSecondary }}>Faça upload de uma imagem para que a IA possa descrevê-la ou modificá-la.</p>
          </div>
        </div>

        <button
          onClick={handleGenerateClick}
          className="w-full py-3 px-6 rounded-full text-lg font-bold transition duration-300 ease-in-out flex items-center justify-center"
          style={{ background: `linear-gradient(90deg, ${VISUAL_JA_COLORS.primary}, ${VISUAL_JA_COLORS.primary})`, color: VISUAL_JA_COLORS.textPrimary, boxShadow: `0 4px 15px ${VISUAL_JA_COLORS.primary}40` }}
          disabled={isLoading}
        >
          {isLoading ? <LoadingSpinner /> : '🚀 GERAR CONTEÚDO AI'}
        </button>

        <div className="mt-3 text-center text-xs opacity-80" style={{ color: VISUAL_JA_COLORS.textSecondary }}>
          Sistema VDMTX © 2025 | Seus prompts e configurações estão sempre ativos para novas gerações.
        </div>
      </div>
    </div>
  );
};

export default ContinuousGenerationPanel;