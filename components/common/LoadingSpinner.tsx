


import React from 'react';
import { VISUAL_JA_COLORS } from '../../constants'; // Updated import

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex items-center justify-center p-4">
      <div
        className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2"
        style={{ borderColor: VISUAL_JA_COLORS.primary }}
      ></div>
      <span className="ml-3 text-lg" style={{ color: VISUAL_JA_COLORS.primary }}>Carregando...</span>
    </div>
  );
};

export default LoadingSpinner;