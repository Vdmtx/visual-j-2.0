


import React, { useRef } from 'react';
import HeroSection from '../landing/HeroSection';
import ServicesSection from '../landing/ServicesSection';
import ProcessSection from '../landing/ProcessSection';
import DeliverySection from '../landing/DeliverySection';
import MultiStepForm from '../forms/MultiStepForm'; // Updated import
import Footer from '../layout/Footer';
import { CompanyData, Language } from '../../types';
import { VISUAL_JA_COLORS } from '../../constants';

interface LandingPageProps {
  onStartFormSubmit: (data: CompanyData) => void;
  onLoginRequest: () => void;
  isAuthenticated: boolean;
  selectedLanguage: Language; // Pass selected language
}

const LandingPage: React.FC<LandingPageProps> = ({ onStartFormSubmit, onLoginRequest, isAuthenticated, selectedLanguage }) => {
  const servicesRef = useRef<HTMLDivElement>(null);
  const processRef = useRef<HTMLDivElement>(null);
  const deliveryRef = useRef<HTMLDivElement>(null);
  const startFormRef = useRef<HTMLDivElement>(null);

  const scrollToSection = (ref: React.RefObject<HTMLDivElement>) => {
    ref.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="flex-1 overflow-y-auto scroll-smooth" style={{ backgroundColor: VISUAL_JA_COLORS.secondary }}>
      <HeroSection onGenerateNow={() => scrollToSection(startFormRef)} onLearnMore={() => scrollToSection(servicesRef)} />

      <div id="services" ref={servicesRef} className="container mx-auto py-16 px-4">
        <ServicesSection />
      </div>

      <div id="process" ref={processRef} className="container mx-auto py-16 px-4">
        <ProcessSection />
      </div>

      <div id="delivery" ref={deliveryRef} className="container mx-auto py-16 px-4">
        <DeliverySection />
      </div>

      <div id="start-form" ref={startFormRef} className="container mx-auto py-16 px-4 max-w-4xl">
        <h2 className="text-4xl font-bold text-center mb-10" style={{ color: VISUAL_JA_COLORS.primary }}>6. Formulário de Início</h2>
        <p className="text-lg text-center mb-8" style={{ color: VISUAL_JA_COLORS.textSecondary }}>
          Começar Seu Pacote Visual Já
        </p>
        {!isAuthenticated && (
          <div className="text-center mb-8">
            <p className="mb-4 text-lg" style={{ color: VISUAL_JA_COLORS.textSecondary }}>
              Para acessar o Dashboard e gerar seu pacote, por favor, faça login ou preencha o formulário abaixo.
            </p>
            <button
              onClick={onLoginRequest}
              className="py-3 px-8 rounded-full text-lg font-bold transition duration-300 ease-in-out mr-4"
              style={{ background: `linear-gradient(90deg, ${VISUAL_JA_COLORS.primary}, ${VISUAL_JA_COLORS.primary})`, color: VISUAL_JA_COLORS.textPrimary, boxShadow: `0 4px 15px ${VISUAL_JA_COLORS.primary}40` }}
            >
              Login com Google (Simulado)
            </button>
            <span className="text-lg font-semibold" style={{ color: VISUAL_JA_COLORS.textPrimary }}>ou</span>
          </div>
        )}
        <MultiStepForm onSubmit={onStartFormSubmit} initialLanguage={selectedLanguage.code} />
      </div>

      <Footer />
    </div>
  );
};

export default LandingPage;