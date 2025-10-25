


import React from 'react';
import { VISUAL_JA_COLORS } from '../../constants'; // Updated import
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface MarketAnalysisDisplayProps {
  content: string;
}

const MarketAnalysisDisplay: React.FC<MarketAnalysisDisplayProps> = ({ content }) => {
  return (
    <div className="p-6 rounded-lg mb-6 shadow-lg" style={{ backgroundColor: VISUAL_JA_COLORS.secondary }}>
      <h2 className="text-3xl font-bold mb-4" style={{ color: VISUAL_JA_COLORS.primary }}>📊 Análise de Mercado</h2>
      <div className="prose prose-invert max-w-none" style={{ color: VISUAL_JA_COLORS.textPrimary }}>
        <Markdown remarkPlugins={[remarkGfm]}>
          {content}
        </Markdown>
      </div>
      <div className="mt-4 text-xs opacity-80" style={{ color: VISUAL_JA_COLORS.textSecondary }}>
        Sistema VDMTX - Design Gráfico e IA © 2025
      </div>
    </div>
  );
};

export default MarketAnalysisDisplay;