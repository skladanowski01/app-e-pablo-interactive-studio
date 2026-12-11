// src/components/header/HorizonNavigationSvg.tsx
'use client';

export function HorizonNavigationSvg() {
  return (
    <div
      aria-hidden="true"
      role="presentation"
      className="absolute inset-0 overflow-hidden pointer-events-none select-none"
    >
      {/* Subtelna siatka punktów wygaszana ku krawędziom */}
      <div
        className="absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(46,255,181,0.38) 1px, transparent 1px)',
          backgroundSize: '30px 30px',
          maskImage:
            'radial-gradient(ellipse 72% 68% at 50% 50%, black 0%, transparent 80%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 72% 68% at 50% 50%, black 0%, transparent 80%)',
        }}
      />

      {/* Miękka szmaragdowa poświata dokładnie za powiększoną kulą */}
      <svg
        viewBox="0 0 1200 680"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="nav-center-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#2effb5" stopOpacity="0.16" />
            <stop offset="55%" stopColor="#2effb5" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#09090b" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="600" cy="340" r="420" fill="url(#nav-center-glow)" />
      </svg>
    </div>
  );
}