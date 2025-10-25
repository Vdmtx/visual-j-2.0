


import React from 'react';
import { HERO_SECTION_CONTENT, VISUAL_JA_COLORS } from '../../constants';

interface HeroSectionProps {
  onGenerateNow: () => void;
  onLearnMore: () => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ onGenerateNow, onLearnMore }) => {
  return (
    <section
      className="relative flex flex-col items-center justify-center text-center h-[70vh] px-4 py-16"
      style={{ background: `linear-gradient(135deg, ${VISUAL_JA_COLORS.gradientFrom}, ${VISUAL_JA_COLORS.gradientTo})` }}
    >
      <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight" style={{ color: VISUAL_JA_COLORS.textPrimary }}>
        <span style={{ color: VISUAL_JA_COLORS.primary }}>{HERO_SECTION_CONTENT.title.split(' ')[0]}</span>{' '}
        {HERO_SECTION_CONTENT.title.split(' ').slice(1).join(' ')}
      </h1>
      <p className="text-xl md:text-2xl mb-10 max-w-3xl" style={{ color: VISUAL_JA_COLORS.textSecondary }}>
        {HERO_SECTION_CONTENT.description}
      </p>
      <div className="flex space-x-4">
        <button
          onClick={onGenerateNow}
          className="py-3 px-8 rounded-full text-lg font-bold transition duration-300 ease-in-out"
          style={{ background: `linear-gradient(90deg, ${VISUAL_JA_COLORS.primary}, ${VISUAL_JA_COLORS.primary})`, color: VISUAL_JA_COLORS.textPrimary, boxShadow: `0 4px 15px ${VISUAL_JA_COLORS.primary}40` }}
        >
          {HERO_SECTION_CONTENT.ctaPrimary}
        </button>
        <button
          onClick={onLearnMore}
          className="py-3 px-8 rounded-full text-lg font-bold transition duration-300 ease-in-out"
          style={{ backgroundColor: VISUAL_JA_COLORS.tertiary, color: VISUAL_JA_COLORS.textPrimary, border: `1px solid ${VISUAL_JA_COLORS.border}` }}
        >
          {HERO_SECTION_CONTENT.ctaSecondary}
        </button>
      </div>
    </section>
  );
};

export default HeroSection;