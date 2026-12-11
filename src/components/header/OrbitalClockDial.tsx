// src/components/header/OrbitalClockDial.tsx
'use client';

import { useEffect, useState } from 'react';

interface ClockAngles {
  readonly hourDeg: number;
  readonly minuteDeg: number;
  readonly secondDeg: number;
}

const OUTER_TICK_R = 96;
const RING_R = 91;
const TRACK_R = 84;
const NUMBERS_R = 73;

const INITIAL_ANGLES: ClockAngles = {
  hourDeg: 0,
  minuteDeg: 0,
  secondDeg: 0,
};

function getClockAngles(now: Date): ClockAngles {
  const ms = now.getMilliseconds();
  const seconds = now.getSeconds() + ms / 1000;
  const minutes = now.getMinutes() + seconds / 60;
  const hours = (now.getHours() % 12) + minutes / 60;

  return {
    hourDeg: hours * 30,
    minuteDeg: minutes * 6,
    secondDeg: seconds * 6,
  };
}

function polarPoint(r: number, deg: number): { x: number; y: number } {
  const rad = (deg * Math.PI) / 180;
  return {
    x: Number((r * Math.sin(rad)).toFixed(2)),
    y: Number((-r * Math.cos(rad)).toFixed(2)),
  };
}

export function OrbitalClockDial({ isActive = true }: { readonly isActive?: boolean }) {
  const [angles, setAngles] = useState<ClockAngles>(INITIAL_ANGLES);

  useEffect(() => {
    if (!isActive) return;

    let rafId = 0;
    const tick = () => {
      setAngles(getClockAngles(new Date()));
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isActive]);


  const hourTicks = Array.from({ length: 12 }, (_, i) => i * 30);
  const hourLabels = Array.from({ length: 12 }, (_, i) => {
    const num = i === 0 ? 12 : i;
    const deg = i * 30;
    const pos = polarPoint(NUMBERS_R, deg);
    return { num, deg, x: pos.x, y: pos.y };
  });

  const hourBall = polarPoint(TRACK_R, angles.hourDeg);
  const minuteBall = polarPoint(TRACK_R, angles.minuteDeg);
  const secondBall = polarPoint(TRACK_R, angles.secondDeg);

  return (
    <svg
      viewBox="-100 -100 200 200"
      aria-hidden="true"
      className="absolute inset-0 w-full h-full overflow-visible pointer-events-none select-none"
    >
      {/* Kreski na zewnętrznej części tarczy */}
      {hourTicks.map((deg) => {
        const isMajor = deg % 90 === 0;
        return (
          <line
            key={deg}
            x1="0"
            y1={-RING_R}
            x2="0"
            y2={isMajor ? -(OUTER_TICK_R + 3) : -OUTER_TICK_R}
            stroke="#2effb5"
            strokeOpacity={isMajor ? '0.75' : '0.38'}
            strokeWidth={isMajor ? '1.8' : '1.1'}
            strokeLinecap="round"
            transform={`rotate(${deg})`}
          />
        );
      })}

      {/* Pierścień bazowy */}
      <circle
        cx="0"
        cy="0"
        r={RING_R}
        fill="none"
        stroke="#10b981"
        strokeOpacity="0.28"
        strokeWidth="1.1"
      />

      {/* Tor kulkowy na wewnętrznym obwodzie */}
      <circle
        cx="0"
        cy="0"
        r={TRACK_R}
        fill="none"
        stroke="#34d399"
        strokeOpacity="0.12"
        strokeWidth="0.9"
      />

      {/* Cyfry godzinowe 1-12 */}
      {hourLabels.map(({ num, deg, x, y }) => {
        const isCardinal = deg % 90 === 0;
        return (
          <text
            key={num}
            x={x}
            y={y}
            textAnchor="middle"
            dominantBaseline="central"
            fill={isCardinal ? '#6ee7b7' : '#a7f3d0'}
            fillOpacity={isCardinal ? '0.78' : '0.45'}
            fontSize={isCardinal ? '6.4' : '5.2'}
            fontWeight={isCardinal ? '700' : '600'}
            className="font-mono"
          >
            {num}
          </text>
        );
      })}

      {/* Kulki startują w stałym położeniu, więc render SSR i klienta jest zgodny. */}
      <>
        {/* Godzinnik — większa kulka w głębokim szmaragdzie */}
        <circle
          cx={hourBall.x}
          cy={hourBall.y}
          r="4.5"
          fill="#059669"
          stroke="#a7f3d0"
          strokeWidth="0.8"
          strokeOpacity="0.65"
        />

        {/* Minutnik — średnia kulka w jasnym szmaragdzie */}
        <circle
          cx={minuteBall.x}
          cy={minuteBall.y}
          r="3.6"
          fill="#34d399"
          stroke="#ecfdf5"
          strokeWidth="0.7"
          strokeOpacity="0.75"
        />

        {/* Sekundnik — mniejsza, szybka kulka w neonowym szmaragdzie */}
        <circle
          cx={secondBall.x}
          cy={secondBall.y}
          r="2.6"
          fill="#2effb5"
        />
      </>
    </svg>
  );
}
