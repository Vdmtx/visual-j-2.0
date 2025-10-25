


import React from 'react';
import { Language, SUPPORTED_LANGUAGES, VISUAL_JA_COLORS } from '../../constants';

interface LanguageSelectorProps {
  onLanguageSelect: (lang: Language) => void;
}

const LanguageSelector: React.FC<LanguageSelectorProps> = ({ onLanguageSelect }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4" style={{ backgroundColor: VISUAL_JA_COLORS.secondary }}>
      <h2 className="text-4xl font-bold mb-8 text-center" style={{ color: VISUAL_JA_COLORS.primary }}>
        Visual Já Nexus
      </h2>
      <p className="text-xl mb-6 text-center" style={{ color: VISUAL_JA_COLORS.textPrimary }}>
        Página Inicial - Escolha o Idioma do Aplicativo
      </p>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-2xl w-full">
        {SUPPORTED_LANGUAGES.map((lang) => (
          <button
            key={lang.code}
            className="flex items-center justify-center p-4 rounded-lg shadow-md hover:scale-105 transition-transform duration-200"
            style={{ backgroundColor: VISUAL_JA_COLORS.tertiary, color: VISUAL_JA_COLORS.textPrimary, border: `1px solid ${VISUAL_JA_COLORS.border}` }}
            onClick={() => onLanguageSelect(lang)}
          >
            <span className="text-2xl mr-2">{lang.flag}</span>
            <span className="text-lg font-medium">{lang.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default LanguageSelector;