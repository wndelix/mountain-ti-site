import React from 'react';

export const CircuitBackground: React.FC = () => {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Deep navy gradient base */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(14, 42, 88, 0.55) 0%, rgba(5, 11, 24, 1) 75%)',
        }}
      />

      {/* Subtle tech grid */}
      <div className="bg-tech-grid absolute inset-0 opacity-70" />

      {/* Soft electric blue ambient glows */}
      <div className="animate-pulse-slow absolute -top-32 -left-32 h-96 w-96 rounded-full bg-sky-500/10 blur-3xl" />
      <div className="animate-pulse-slow absolute -right-32 -bottom-32 h-96 w-96 rounded-full bg-blue-600/10 blur-3xl" />

      {/* Subtle circuit lines SVG */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.07]"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        viewBox="0 0 1920 1080"
      >
        {/* Top left circuit */}
        <path
          d="M0 120 H180 L230 170 H420"
          stroke="#38bdf8"
          strokeWidth="2"
          fill="none"
        />
        <circle cx="420" cy="170" r="4" fill="#38bdf8" />
        <path
          d="M0 155 H140 L195 210 H310"
          stroke="#00b4ff"
          strokeWidth="1.5"
          fill="none"
        />
        <circle cx="310" cy="210" r="3" fill="#00b4ff" />

        {/* Top right circuit */}
        <path
          d="M1920 140 H1720 L1660 200 H1480"
          stroke="#38bdf8"
          strokeWidth="2"
          fill="none"
        />
        <circle cx="1480" cy="200" r="4" fill="#38bdf8" />

        {/* Bottom left circuit */}
        <path
          d="M0 920 H210 L260 870 H450"
          stroke="#00b4ff"
          strokeWidth="1.5"
          fill="none"
        />
        <circle cx="450" cy="870" r="3.5" fill="#00b4ff" />

        {/* Bottom right circuit */}
        <path
          d="M1920 940 H1690 L1630 880 H1420"
          stroke="#38bdf8"
          strokeWidth="2"
          fill="none"
        />
        <circle cx="1420" cy="880" r="4" fill="#38bdf8" />
      </svg>
    </div>
  );
};
