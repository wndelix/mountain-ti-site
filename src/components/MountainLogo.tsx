import React from 'react';

interface MountainLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const MountainLogo: React.FC<MountainLogoProps> = ({
  className = '',
  size = 'lg',
}) => {
  const dimensions = {
    sm: 'w-9 h-9',
    md: 'w-14 h-14',
    lg: 'w-24 h-24',
    xl: 'w-32 h-32',
  }[size];

  return (
    <svg
      viewBox="0 0 120 90"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${dimensions} ${className}`}
      aria-label="Logotipo Mountain T.I."
    >
      <defs>
        <linearGradient id="mountainGrad" x1="10" y1="15" x2="110" y2="80" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="50%" stopColor="#00b4ff" />
          <stop offset="100%" stopColor="#1d4ed8" />
        </linearGradient>
        <linearGradient id="peakHighlight" x1="60" y1="10" x2="60" y2="75" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.2" />
        </linearGradient>
      </defs>

      {/* Outer mountain silhouette */}
      <path
        d="M8 74L36 30L50 48L64 14L86 52L96 38L114 74H8Z"
        fill="url(#mountainGrad)"
        fillOpacity="0.16"
        stroke="url(#mountainGrad)"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {/* Central peak highlight */}
      <path
        d="M64 14L50 48L57 44L64 52L71 42L86 52L64 14Z"
        fill="url(#peakHighlight)"
        fillOpacity="0.28"
      />

      {/* Circuit traces inside the mountain */}
      <path
        d="M64 74V46M64 46L54 36M64 54L75 44M44 74V56L36 46M84 74V60L93 52"
        stroke="#38bdf8"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Circuit nodes */}
      <circle cx="64" cy="46" r="2.8" fill="#ffffff" stroke="#00b4ff" strokeWidth="1.5" />
      <circle cx="54" cy="36" r="2.5" fill="#00b4ff" />
      <circle cx="75" cy="44" r="2.5" fill="#00b4ff" />
      <circle cx="36" cy="46" r="2.5" fill="#38bdf8" />
      <circle cx="93" cy="52" r="2.5" fill="#38bdf8" />

      {/* Base horizon line */}
      <path
        d="M4 74H116"
        stroke="#00b4ff"
        strokeOpacity="0.5"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
};
