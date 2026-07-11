import React from 'react';

interface LogoMarkProps {
  className?: string;
  size?: number;
}

export const LogoMark: React.FC<LogoMarkProps> = ({ className = '', size = 36 }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className}`}
      aria-hidden="true"
    >
      {/* Outer shield/rounded-square frame with responsive theme color */}
      <rect 
        x="3" 
        y="3" 
        width="34" 
        height="34" 
        rx="8" 
        stroke="currentColor" 
        strokeWidth="2.5" 
        className="text-brand-text/80 transition-colors" 
      />
      
      {/* Generator base grid anchor */}
      <line 
        x1="10" 
        y1="28" 
        x2="30" 
        y2="28" 
        stroke="currentColor" 
        strokeWidth="2.5" 
        strokeLinecap="round" 
        className="text-brand-text/90 transition-colors"
      />
      
      {/* Generator casing block */}
      <rect 
        x="12" 
        y="18" 
        width="16" 
        height="8" 
        rx="1" 
        fill="currentColor" 
        fillOpacity="0.1" 
        stroke="currentColor" 
        strokeWidth="2" 
        className="text-brand-text/90 transition-colors"
      />
      
      {/* Technical cooling vertical grill slots */}
      <line x1="16" y1="21" x2="16" y2="23" stroke="currentColor" strokeWidth="1.5" className="text-brand-text/80" />
      <line x1="20" y1="21" x2="20" y2="23" stroke="currentColor" strokeWidth="1.5" className="text-brand-text/80" />
      <line x1="24" y1="21" x2="24" y2="23" stroke="currentColor" strokeWidth="1.5" className="text-brand-text/80" />
      
      {/* Integrated lightning energy bolt intersecting top down */}
      <polygon
        points="22,6 14,18 20,18 18,26 26,14 20,14"
        fill="#f59e0b"
        stroke="#f59e0b"
        strokeWidth="1"
        strokeLinejoin="round"
      />
    </svg>
  );
};
export default LogoMark;
