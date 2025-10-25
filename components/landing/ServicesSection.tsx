


import React from 'react';
import { SERVICES_SECTION_CONTENT, VISUAL_JA_COLORS } from '../../constants';

const ServicesSection: React.FC = () => {
  return (
    <section className="py-16">
      <h2 className="text-4xl font-bold text-center mb-12" style={{ color: VISUAL_JA_COLORS.primary }}>3. {SERVICES_SECTION_CONTENT.title}</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {SERVICES_SECTION_CONTENT.pillars.map((pillar, index) => (
          <div
            key={index}
            className="p-8 rounded-lg shadow-xl text-center flex flex-col items-center"
            style={{ backgroundColor: VISUAL_JA_COLORS.tertiary, border: `1px solid ${VISUAL_JA_COLORS.border}` }}
          >
            <div className="text-5xl mb-4">{pillar.icon}</div>
            <h3 className="text-2xl font-semibold mb-4" style={{ color: VISUAL_JA_COLORS.textPrimary }}>{pillar.heading}</h3>
            <ul className="text-left space-y-2 text-sm" style={{ color: VISUAL_JA_COLORS.textSecondary }}>
              {pillar.items.map((item, i) => (
                <li key={i} className="flex items-start">
                  <span className="mr-2" style={{ color: VISUAL_JA_COLORS.primary }}>•</span> {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;