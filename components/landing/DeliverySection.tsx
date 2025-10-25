


import React from 'react';
import { DELIVERY_SECTION_CONTENT, VISUAL_JA_COLORS } from '../../constants';

const DeliverySection: React.FC = () => {
  return (
    <section className="py-16">
      <h2 className="text-4xl font-bold text-center mb-12" style={{ color: VISUAL_JA_COLORS.primary }}>5. {DELIVERY_SECTION_CONTENT.title}</h2>
      <div className="max-w-4xl mx-auto">
        <h3 className="text-3xl font-semibold mb-6" style={{ color: VISUAL_JA_COLORS.textPrimary }}>{DELIVERY_SECTION_CONTENT.subtitle}</h3>
        <p className="text-lg mb-8" style={{ color: VISUAL_JA_COLORS.textSecondary }}>{DELIVERY_SECTION_CONTENT.summary}</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
          {DELIVERY_SECTION_CONTENT.items.map((item, index) => (
            <div key={index} className="flex items-center">
              <span className="text-2xl mr-3" style={{ color: VISUAL_JA_COLORS.primary }}>✔</span>
              <span className="text-lg" style={{ color: VISUAL_JA_COLORS.textSecondary }}>{item}</span>
            </div>
          ))}
        </div>

        <h3 className="text-3xl font-semibold mb-6" style={{ color: VISUAL_JA_COLORS.textPrimary }}>Componentes Inclusos:</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {DELIVERY_SECTION_CONTENT.includedComponents.map((component, index) => (
            <div
              key={index}
              className="p-6 rounded-lg shadow-lg"
              style={{ backgroundColor: VISUAL_JA_COLORS.tertiary, border: `1px solid ${VISUAL_JA_COLORS.border}` }}
            >
              <h4 className="text-xl font-semibold mb-2" style={{ color: VISUAL_JA_COLORS.primary }}>{component.heading}</h4>
              <p className="text-sm" style={{ color: VISUAL_JA_COLORS.textSecondary }}>{component.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DeliverySection;