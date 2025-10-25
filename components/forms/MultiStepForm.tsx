


import React, { useState } from 'react';
import { CompanyData } from '../../types';
import { VISUAL_JA_COLORS, SUPPORTED_LANGUAGES, INTRO_MESSAGE } from '../../constants';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import LoadingSpinner from '../common/LoadingSpinner'; // Assuming this is still needed if form submission is long

interface MultiStepFormProps {
  onSubmit: (data: CompanyData) => void;
  initialLanguage: string;
}

const MultiStepForm: React.FC<MultiStepFormProps> = ({ onSubmit, initialLanguage }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<CompanyData>({
    name: '',
    location: '',
    sector: '',
    description: '',
    language: initialLanguage,
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isLoading, setIsLoading] = useState(false); // Local loading for form submission

  const validateStep = () => {
    const newErrors: { [key: string]: string } = {};
    if (step === 1) {
      if (!formData.name) newErrors.name = 'Nome da Empresa é obrigatório.';
      if (!formData.location) newErrors.location = 'Localização é obrigatória.';
    } else if (step === 2) {
      if (!formData.sector) newErrors.sector = 'Setor/Indústria é obrigatório.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep()) {
      setStep((prev) => prev + 1);
    }
  };

  const prevStep = () => {
    setStep((prev) => prev - 1);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
    // Clear error on change if it exists
    if (errors[id]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[id];
        return newErrors;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validateStep()) {
      setIsLoading(true);
      try {
        await onSubmit(formData); // This calls the App.tsx handler, which sets global loading
      } finally {
        setIsLoading(false); // Reset local loading
      }
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <>
            <div className="mb-6 p-4 rounded-lg" style={{ backgroundColor: VISUAL_JA_COLORS.tertiary, border: `1px solid ${VISUAL_JA_COLORS.border}` }}>
                <Markdown remarkPlugins={[remarkGfm]} className="prose prose-invert max-w-none" style={{ color: VISUAL_JA_COLORS.textPrimary }}>
                    {INTRO_MESSAGE}
                </Markdown>
            </div>
            <div className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-lg font-medium mb-1" style={{ color: VISUAL_JA_COLORS.textPrimary }}>Nome da Empresa <span style={{ color: VISUAL_JA_COLORS.primary }}>*</span></label>
                <input
                  type="text"
                  id="name"
                  className={`w-full p-3 rounded-md border ${errors.name ? 'border-red-500' : ''}`}
                  style={{ backgroundColor: VISUAL_JA_COLORS.inputBg, borderColor: VISUAL_JA_COLORS.border, color: VISUAL_JA_COLORS.textPrimary }}
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Ex: Minha Startup"
                  required
                  disabled={isLoading}
                />
                {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="location" className="block text-lg font-medium mb-1" style={{ color: VISUAL_JA_COLORS.textPrimary }}>Localização <span style={{ color: VISUAL_JA_COLORS.primary }}>*</span></label>
                <input
                  type="text"
                  id="location"
                  className={`w-full p-3 rounded-md border ${errors.location ? 'border-red-500' : ''}`}
                  style={{ backgroundColor: VISUAL_JA_COLORS.inputBg, borderColor: VISUAL_JA_COLORS.border, color: VISUAL_JA_COLORS.textPrimary }}
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="Ex: São Paulo, Brasil"
                  required
                  disabled={isLoading}
                />
                {errors.location && <p className="text-red-500 text-sm mt-1">{errors.location}</p>}
              </div>
            </div>
          </>
        );
      case 2:
        return (
          <div className="space-y-4">
            <div>
              <label htmlFor="sector" className="block text-lg font-medium mb-1" style={{ color: VISUAL_JA_COLORS.textPrimary }}>Setor/Indústria <span style={{ color: VISUAL_JA_COLORS.primary }}>*</span></label>
              <input
                type="text"
                id="sector"
                className={`w-full p-3 rounded-md border ${errors.sector ? 'border-red-500' : ''}`}
                style={{ backgroundColor: VISUAL_JA_COLORS.inputBg, borderColor: VISUAL_JA_COLORS.border, color: VISUAL_JA_COLORS.textPrimary }}
                value={formData.sector}
                onChange={handleChange}
                placeholder="Ex: Tecnologia, E-commerce, Consultoria"
                required
                disabled={isLoading}
              />
              {errors.sector && <p className="text-red-500 text-sm mt-1">{errors.sector}</p>}
            </div>
            <div>
              <label htmlFor="description" className="block text-lg font-medium mb-1" style={{ color: VISUAL_JA_COLORS.textPrimary }}>Descrição (Opcional)</label>
              <textarea
                id="description"
                rows={4}
                className="w-full p-3 rounded-md border resize-y"
                style={{ backgroundColor: VISUAL_JA_COLORS.inputBg, borderColor: VISUAL_JA_COLORS.border, color: VISUAL_JA_COLORS.textPrimary }}
                value={formData.description}
                onChange={handleChange}
                placeholder="Descreva sua empresa, produtos, público-alvo..."
                disabled={isLoading}
              ></textarea>
            </div>
            <div>
              <label htmlFor="language" className="block text-lg font-medium mb-1" style={{ color: VISUAL_JA_COLORS.textPrimary }}>Idioma do Material</label>
              <select
                id="language"
                className="w-full p-3 rounded-md border"
                style={{ backgroundColor: VISUAL_JA_COLORS.inputBg, borderColor: VISUAL_JA_COLORS.border, color: VISUAL_JA_COLORS.textPrimary }}
                value={formData.language}
                onChange={handleChange}
                disabled={isLoading}
              >
                {SUPPORTED_LANGUAGES.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.name} {lang.flag}
                  </option>
                ))}
              </select>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="p-8 rounded-lg shadow-2xl" style={{ backgroundColor: VISUAL_JA_COLORS.secondary, border: `1px solid ${VISUAL_JA_COLORS.border}` }}>
      <div className="flex justify-between items-center mb-6">
        <div className="flex space-x-2">
          {[1, 2].map((s) => (
            <div
              key={s}
              className={`w-10 h-2 rounded-full ${s === step ? 'bg-cyan-500' : 'bg-gray-600'}`}
              style={{ backgroundColor: s === step ? VISUAL_JA_COLORS.primary : VISUAL_JA_COLORS.border }}
            ></div>
          ))}
        </div>
        <span className="text-sm font-semibold" style={{ color: VISUAL_JA_COLORS.textSecondary }}>Etapa {step} de 2</span>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {renderStep()}

        <div className="flex justify-between mt-8">
          {step > 1 && (
            <button
              type="button"
              onClick={prevStep}
              className="py-2 px-6 rounded-full text-lg font-bold transition duration-300 ease-in-out"
              style={{ backgroundColor: VISUAL_JA_COLORS.tertiary, color: VISUAL_JA_COLORS.textPrimary }}
              disabled={isLoading}
            >
              Anterior
            </button>
          )}
          {step < 2 && (
            <button
              type="button"
              onClick={nextStep}
              className="py-2 px-6 rounded-full text-lg font-bold transition duration-300 ease-in-out ml-auto"
              style={{ background: `linear-gradient(90deg, ${VISUAL_JA_COLORS.primary}, ${VISUAL_JA_COLORS.primary})`, color: VISUAL_JA_COLORS.textPrimary, boxShadow: `0 4px 15px ${VISUAL_JA_COLORS.primary}40` }}
              disabled={isLoading}
            >
              Próximo
            </button>
          )}
          {step === 2 && (
            <button
              type="submit"
              className="w-full py-3 px-6 rounded-full text-lg font-bold transition duration-300 ease-in-out"
              style={{ background: `linear-gradient(90deg, ${VISUAL_JA_COLORS.primary}, ${VISUAL_JA_COLORS.primary})`, color: VISUAL_JA_COLORS.textPrimary, boxShadow: `0 4px 15px ${VISUAL_JA_COLORS.primary}40` }}
              disabled={isLoading}
            >
              {isLoading ? <LoadingSpinner /> : '🚀 Gerar Pacote Completo'}
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default MultiStepForm;