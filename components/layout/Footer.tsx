


import React from 'react';
import { FOOTER_CONTENT, VISUAL_JA_COLORS } from '../../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-t from-slate-900 to-slate-800 text-white py-12 px-4" style={{ background: `linear-gradient(to top, ${VISUAL_JA_COLORS.gradientFrom}, ${VISUAL_JA_COLORS.gradientTo})` }}>
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand Info */}
        <div className="flex flex-col">
          <h3 className="text-2xl font-bold mb-4" style={{ color: VISUAL_JA_COLORS.primary }}>Visual Já</h3>
          <p className="text-sm" style={{ color: VISUAL_JA_COLORS.textSecondary }}>{FOOTER_CONTENT.tagline}</p>
        </div>

        {/* Navigation */}
        <div>
          <h4 className="text-lg font-semibold mb-4" style={{ color: VISUAL_JA_COLORS.textPrimary }}>{FOOTER_CONTENT.navigation.heading}</h4>
          <ul className="space-y-2">
            {FOOTER_CONTENT.navigation.links.map((link, index) => (
              <li key={index}>
                <a href={link.href} className="text-sm hover:underline" style={{ color: VISUAL_JA_COLORS.textSecondary }}>{link.text}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h4 className="text-lg font-semibold mb-4" style={{ color: VISUAL_JA_COLORS.textPrimary }}>{FOOTER_CONTENT.resources.heading}</h4>
          <ul className="space-y-2">
            {FOOTER_CONTENT.resources.links.map((link, index) => (
              <li key={index}>
                <a href={link.href} className="text-sm hover:underline" style={{ color: VISUAL_JA_COLORS.textSecondary }}>{link.text}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-lg font-semibold mb-4" style={{ color: VISUAL_JA_COLORS.textPrimary }}>{FOOTER_CONTENT.contact.heading}</h4>
          <p className="text-sm mb-4" style={{ color: VISUAL_JA_COLORS.textSecondary }}>{FOOTER_CONTENT.contact.text}</p>
          <button
            className="py-2 px-4 rounded-full text-sm font-semibold transition duration-200"
            style={{ backgroundColor: VISUAL_JA_COLORS.primary, color: VISUAL_JA_COLORS.textPrimary }}
            onClick={() => alert("Fale Conosco clicado!")} // Placeholder action
          >
            {FOOTER_CONTENT.contact.button}
          </button>
        </div>
      </div>

      <div className="border-t mt-12 pt-8 text-center text-xs" style={{ borderColor: VISUAL_JA_COLORS.border, color: VISUAL_JA_COLORS.textSecondary }}>
        {FOOTER_CONTENT.info}
      </div>
    </footer>
  );
};

export default Footer;