


import React from 'react';
import { PROCESS_SECTION_CONTENT, VISUAL_JA_COLORS } from '../../constants';

const ProcessSection: React.FC = () => {
  return (
    <section className="py-16">
      <h2 className="text-4xl font-bold text-center mb-12" style={{ color: VISUAL_JA_COLORS.primary }}>4. {PROCESS_SECTION_CONTENT.title}</h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {PROCESS_SECTION_CONTENT.steps.map((step, index) => (
          <React.Fragment key={index}>
            <div
              className="p-6 rounded-lg shadow-xl flex flex-col items-center text-center"
              style={{ backgroundColor: VISUAL_JA_COLORS.tertiary, border: `1px solid ${VISUAL_JA_COLORS.border}` }}
            >
              <div className="text-5xl font-bold mb-4" style={{ color: VISUAL_JA_COLORS.primary }}>{step.num}</div>
              <h3 className="text-xl font-semibold mb-2" style={{ color: VISUAL_JA_COLORS.textPrimary }}>{step.heading}</h3>
              <p className="text-sm" style={{ color: VISUAL_JA_COLORS.textSecondary }}>{step.description}</p>
            </div>
            {index < PROCESS_SECTION_CONTENT.steps.length - 1 && (
              <div className="hidden md:flex items-center justify-center text-4xl" style={{ color: VISUAL_JA_COLORS.primary }}>
                →
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </section>
  );
};

export default ProcessSection;