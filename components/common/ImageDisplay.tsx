


import React from 'react';
import { VISUAL_JA_COLORS } from '../../constants'; // Updated import

interface ImageDisplayProps {
  src: string;
  alt: string;
  className?: string;
}

const ImageDisplay: React.FC<ImageDisplayProps> = ({ src, alt, className }) => {
  return (
    <div
      className={`relative border-2 rounded-lg overflow-hidden ${className || ''}`}
      style={{ borderColor: VISUAL_JA_COLORS.primary }}
    >
      <img src={src} alt={alt} className="w-full h-auto object-cover" />
      <div
        className="absolute bottom-0 left-0 right-0 p-2 text-xs opacity-75"
        style={{ background: `linear-gradient(to top, ${VISUAL_JA_COLORS.secondary}AA, transparent)` }}
      >
        <span className="text-white">VDMTX © 2025</span>
      </div>
    </div>
  );
};

export default ImageDisplay;