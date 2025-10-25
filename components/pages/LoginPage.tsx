


import React from 'react';
import { VISUAL_JA_COLORS } from '../../constants';

interface LoginPageProps {
  onLoginSuccess: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4" style={{ backgroundColor: VISUAL_JA_COLORS.secondary }}>
      <div className="p-8 rounded-lg shadow-2xl text-center max-w-md w-full" style={{ backgroundColor: VISUAL_JA_COLORS.tertiary }}>
        <h2 className="text-3xl font-bold mb-6" style={{ color: VISUAL_JA_COLORS.primary }}>Autenticação</h2>
        <p className="text-lg mb-8" style={{ color: VISUAL_JA_COLORS.textPrimary }}>
          O site utiliza OAuth para autenticação. Faça login para acessar o Dashboard.
        </p>
        <button
          onClick={onLoginSuccess}
          className="w-full py-3 px-6 rounded-full text-lg font-bold transition duration-300 ease-in-out flex items-center justify-center"
          style={{ background: `linear-gradient(90deg, ${VISUAL_JA_COLORS.primary}, ${VISUAL_JA_COLORS.primary})`, color: VISUAL_JA_COLORS.textPrimary, boxShadow: `0 4px 15px ${VISUAL_JA_COLORS.primary}40` }}
        >
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/768px-Google_%22G%22_logo.svg.png"
            alt="Google logo"
            className="w-6 h-6 mr-3"
          />
          Login com Google (Simulado)
        </button>
      </div>
    </div>
  );
};

export default LoginPage;