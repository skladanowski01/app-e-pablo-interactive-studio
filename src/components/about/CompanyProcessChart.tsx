// src/components/about/CompanyProcessChart.tsx
'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { COMPANY_PROCESS_STEPS } from '@/data/about/companyProcessSteps';

gsap.registerPlugin(ScrollTrigger);

const SVG_WIDTH = 1200;
const SVG_HEIGHT = 224;

const AXIS_ORIGIN_X = 84;
const AXIS_ORIGIN_Y = 198;
const AXIS_TOP_Y = 22;
const AXIS_RIGHT_X = 1156;
const AXIS_END_Y = 26;

const STRAIGHT_DIAGONAL_PATH = `M ${AXIS_ORIGIN_X} ${AXIS_ORIGIN_Y} L ${AXIS_RIGHT_X} ${AXIS_END_Y}`;

interface CompanyProcessChartProps {
  /** Referencja do zewnętrznego toru sekcji (md:h-[520vh]) */
  readonly sectionRef: React.RefObject<HTMLElement | null>;
  /** Referencja do sceny startowej (fale wody + powiększona kulka na środku) */
  readonly centerStageRef: React.RefObject<HTMLDivElement | null>;
}

/**
 * Odpowiedzialność (SRP): Prowadzi powolną, płynną choreografię sekcji pod scrollem:
 * spokojne wejście kulki z szerokimi falami -> 3 miękkie podskoki -> łagodne
 * wejście w róg osi L -> stopniowe odsłonięcie treści -> spokojna wspinaczka
 * po prostej ukośnej z powolnymi kręgami na wodzie przy 4 ikonach.
 */
export function CompanyProcessChart({
  sectionRef,
  centerStageRef,
}: CompanyProcessChartProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const ballRef = useRef<SVGCircleElement | null>(null);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const centerStageEl = centerStageRef.current;
    const containerEl = containerRef.current;
    const svgEl = svgRef.current;
    const pathEl = pathRef.current;
    const ballEl = ballRef.current;

    if (!sectionEl || !containerEl || !svgEl || !pathEl || !ballEl) return;

    const revealItems = Array.from(
      sectionEl.querySelectorAll<HTMLElement>('[data-about-reveal]')
    );
    const waterWaves = centerStageEl
      ? Array.from(
          centerStageEl.querySelectorAll<HTMLElement>('[data-water-wave]')
        )
      : [];
    const centerBallEl = centerStageEl?.querySelector<HTMLElement>(
      '[data-center-ball]'
    );
    const chartShellEl = containerEl.querySelector<HTMLElement>(
      '[data-chart-shell]'
    );
    const tiles = Array.from(
      containerEl.querySelectorAll<HTMLElement>('[data-chart-tile]')
    );
    const rings = Array.from(
      containerEl.querySelectorAll<SVGCircleElement>('[data-icon-ring]')
    );
    const originRingEl = containerEl.querySelector<SVGCircleElement>(
      '[data-origin-ring]'
    );
    const summaryEl = containerEl.querySelector('[data-chart-summary]');

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReduced) {
      if (centerStageEl) gsap.set(centerStageEl, { opacity: 0 });
      gsap.set(revealItems, { autoAlpha: 1, y: 0 });
      if (chartShellEl) gsap.set(chartShellEl, { autoAlpha: 1, y: 0 });
      gsap.set(tiles, { autoAlpha: 1, y: 0, borderColor: '#2effb5' });
      gsap.set(rings, { opacity: 0 });
      if (originRingEl) gsap.set(originRingEl, { opacity: 0 });
      if (summaryEl) gsap.set(summaryEl, { autoAlpha: 1, y: 0 });
      gsap.set(ballEl, {
        attr: { cx: AXIS_RIGHT_X, cy: AXIS_END_Y },
        opacity: 1,
      });
      return;
    }

    const getOriginDelta = (): { readonly x: number; readonly y: number } => {
      const viewportEl = centerStageEl?.parentElement ?? sectionEl;
      const viewportRect = viewportEl.getBoundingClientRect();
      const svgRect = svgEl.getBoundingClientRect();

      if (svgRect.width === 0 || svgRect.height === 0) {
        return { x: 0, y: 0 };
      }

      const originScreenX =
        svgRect.left + (AXIS_ORIGIN_X / SVG_WIDTH) * svgRect.width;
      const originScreenY =
        svgRect.top + (AXIS_ORIGIN_Y / SVG_HEIGHT) * svgRect.height;

      const viewportCenterX = viewportRect.left + viewportRect.width / 2;
      const viewportCenterY = viewportRect.top + viewportRect.height / 2;

      return {
        x: Math.round(originScreenX - viewportCenterX),
        y: Math.round(originScreenY - viewportCenterY),
      };
    };

    const totalLength = pathEl.getTotalLength();
    const mm = gsap.matchMedia();

    const buildTimeline = (isDesktop: boolean) => {
      gsap.set(pathEl, {
        strokeDasharray: totalLength,
        strokeDashoffset: totalLength,
      });
      gsap.set(ballEl, {
        attr: { cx: AXIS_ORIGIN_X, cy: AXIS_ORIGIN_Y },
        opacity: 0,
      });
      gsap.set(tiles, {
        autoAlpha: isDesktop ? 0 : 0.25,
        y: 12,
        borderColor: 'rgb(39, 39, 42)',
      });
      gsap.set(rings, { attr: { r: 22 }, opacity: 0 });
      if (originRingEl) gsap.set(originRingEl, { attr: { r: 8 }, opacity: 0 });
      if (summaryEl) gsap.set(summaryEl, { autoAlpha: 0, y: 8 });

      if (isDesktop && centerStageEl && centerBallEl) {
        gsap.set(centerStageEl, { opacity: 0 });
        gsap.set(centerBallEl, { x: 0, y: 0, scale: 2.4, autoAlpha: 1 });
        gsap.set(waterWaves, {
          xPercent: -50,
          yPercent: -50,
          scale: 0.35,
          opacity: 0,
        });
        gsap.set(revealItems, { autoAlpha: 0, y: 20 });
        if (chartShellEl) gsap.set(chartShellEl, { autoAlpha: 0, y: 12 });
      } else {
        if (centerStageEl) gsap.set(centerStageEl, { opacity: 0 });
        gsap.set(revealItems, { autoAlpha: 1, y: 0 });
        if (chartShellEl) gsap.set(chartShellEl, { autoAlpha: 1, y: 0 });
      }

      const introFade = isDesktop ? 0.9 : 0;

      const b1Up = isDesktop ? 0.9 : 0;
      const b1Down = isDesktop ? 0.9 : 0;
      const t1 = introFade + b1Up + b1Down + (isDesktop ? 0.25 : 0);

      const b2Up = isDesktop ? 0.8 : 0;
      const b2Down = isDesktop ? 0.8 : 0;
      const t2 = t1 + b2Up + b2Down + (isDesktop ? 0.25 : 0);

      const b3Up = isDesktop ? 0.7 : 0;
      const strikeDuration = isDesktop ? 1.25 : 0;
      const impactTime = t2 + b3Up + strikeDuration;
      const climbDuration = 8.5;

      const tl = gsap.timeline({
        scrollTrigger: isDesktop
          ? {
              trigger: sectionEl,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 1.4,
              refreshPriority: -1,
              invalidateOnRefresh: true,
            }
          : {
              trigger: containerEl,
              start: 'top 78%',
              end: 'bottom 35%',
              scrub: 1.2,
              invalidateOnRefresh: true,
            },
      });

      if (isDesktop && centerStageEl && centerBallEl) {
        // --- WEJŚCIE: spokojne pojawienie się kulki i pierwsza powolna fala na tafli ---
        tl.to(
          centerStageEl,
          {
            opacity: 1,
            duration: introFade,
            ease: 'power2.out',
          },
          0
        );

        if (waterWaves.length > 0) {
          tl.fromTo(
            waterWaves,
            { xPercent: -50, yPercent: -50, scale: 0.35, opacity: 0.75 },
            {
              xPercent: -50,
              yPercent: -50,
              scale: 2.8,
              opacity: 0,
              duration: 1.7,
              stagger: 0.24,
              ease: 'power1.out',
              immediateRender: false,
              force3D: true,
            },
            0.15
          );
        }

        // --- 1. MIĘKKI PODSKOK ---
        tl.to(
          centerBallEl,
          {
            y: -66,
            scale: 2.25,
            duration: b1Up,
            ease: 'sine.out',
            force3D: true,
          },
          introFade
        ).to(
          centerBallEl,
          {
            y: 0,
            scale: 1.95,
            duration: b1Down,
            ease: 'sine.in',
            force3D: true,
          },
          introFade + b1Up
        );

        // Powolna fala po pierwszym dotknięciu tafli
        if (waterWaves.length > 0) {
          tl.fromTo(
            waterWaves,
            { xPercent: -50, yPercent: -50, scale: 0.35, opacity: 0.7 },
            {
              xPercent: -50,
              yPercent: -50,
              scale: 2.6,
              opacity: 0,
              duration: 1.75,
              stagger: 0.24,
              ease: 'power1.out',
              immediateRender: false,
              force3D: true,
            },
            introFade + b1Up + b1Down - 0.1
          );
        }

        // --- 2. MIĘKKI PODSKOK ---
        tl.to(
          centerBallEl,
          {
            y: -46,
            scale: 1.7,
            duration: b2Up,
            ease: 'sine.out',
            force3D: true,
          },
          t1
        ).to(
          centerBallEl,
          {
            y: 0,
            scale: 1.45,
            duration: b2Down,
            ease: 'sine.in',
            force3D: true,
          },
          t1 + b2Up
        );

        // Druga powolna fala po dotknięciu tafli
        if (waterWaves.length > 0) {
          tl.fromTo(
            waterWaves,
            { xPercent: -50, yPercent: -50, scale: 0.35, opacity: 0.55 },
            {
              xPercent: -50,
              yPercent: -50,
              scale: 2.2,
              opacity: 0,
              duration: 1.6,
              stagger: 0.22,
              ease: 'power1.out',
              immediateRender: false,
              force3D: true,
            },
            t1 + b2Up + b2Down - 0.1
          );
        }

        // Łagodne odsłonięcie osi wykresu L przed ostatnim wybiciem
        if (chartShellEl) {
          tl.to(
            chartShellEl,
            {
              autoAlpha: 1,
              y: 0,
              duration: 1.0,
              ease: 'power2.out',
              force3D: true,
            },
            t2 - 0.2
          );
        }

        // --- 3. PODSKOK I ŁAGODNE WEJŚCIE W RÓG OSI L ---
        tl.to(
          centerBallEl,
          {
            y: -28,
            scale: 1.2,
            duration: b3Up,
            ease: 'sine.out',
            force3D: true,
          },
          t2
        )
          .to(
            centerBallEl,
            {
              x: () => getOriginDelta().x,
              y: () => getOriginDelta().y,
              scale: 0.95,
              duration: strikeDuration,
              ease: 'power2.inOut',
              force3D: true,
            },
            t2 + b3Up
          )
          .to(
            centerStageEl,
            {
              opacity: 0,
              duration: 0.5,
              ease: 'power1.out',
            },
            impactTime - 0.15
          )
          .set(centerBallEl, { autoAlpha: 0 }, impactTime)
          .set(ballEl, { opacity: 1 }, impactTime);

        if (originRingEl) {
          tl.fromTo(
            originRingEl,
            { attr: { r: 8 }, opacity: 0.85 },
            {
              attr: { r: 44 },
              opacity: 0,
              duration: 1.35,
              ease: 'power1.out',
              immediateRender: false,
            },
            impactTime
          );
        }

        // Stopniowe, spokojne odsłonięcie napisów po wejściu kulki na oś
        tl.to(
          revealItems,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.85,
            stagger: 0.16,
            ease: 'power2.out',
            force3D: true,
          },
          impactTime + 0.25
        );
      } else {
        tl.set(ballEl, { opacity: 1 }, 0);
      }

      // FAZA 4: Powolna, jednolita wspinaczka piłeczki po prostej ukośnej
      tl.to(
        pathEl,
        {
          strokeDashoffset: 0,
          duration: climbDuration,
          ease: 'none',
        },
        impactTime
      ).to(
        ballEl,
        {
          attr: { cx: AXIS_RIGHT_X, cy: AXIS_END_Y },
          duration: climbDuration,
          ease: 'none',
        },
        impactTime
      );

      // Zaliczenie każdej z 4 ikon -> powolne kręgi na wodzie + zapalenie kafelka
      COMPANY_PROCESS_STEPS.forEach((step, index) => {
        const hitAt = impactTime + step.progressAt * climbDuration;
        const outerRing = rings[index * 2];
        const innerRing = rings[index * 2 + 1];
        const tileEl = tiles[index];

        if (outerRing) {
          tl.fromTo(
            outerRing,
            { attr: { r: 22 }, opacity: 0.8 },
            {
              attr: { r: 50 },
              opacity: 0,
              duration: 1.35,
              ease: 'power1.out',
              immediateRender: false,
            },
            hitAt
          );
        }

        if (innerRing) {
          tl.fromTo(
            innerRing,
            { attr: { r: 22 }, opacity: 0.55 },
            {
              attr: { r: 66 },
              opacity: 0,
              duration: 1.65,
              ease: 'power1.out',
              immediateRender: false,
            },
            hitAt + 0.22
          );
        }

        if (tileEl) {
          tl.to(
            tileEl,
            {
              autoAlpha: 1,
              y: 0,
              borderColor: '#2effb5',
              duration: 0.9,
              ease: 'power2.out',
              force3D: true,
            },
            hitAt
          );
        }
      });

      // Podsumowanie na końcu wspinaczki i chwila oddechu przed wyjściem z sekcji
      if (summaryEl) {
        tl.to(
          summaryEl,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.85,
            ease: 'power2.out',
            force3D: true,
          },
          impactTime + climbDuration - 0.7
        );
      }

      tl.to({}, { duration: 1.4 });
    };

    mm.add('(min-width: 768px)', () => {
      buildTimeline(true);
    });

    mm.add('(max-width: 767px)', () => {
      buildTimeline(false);
    });

    const timerId = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 150);

    return () => {
      window.clearTimeout(timerId);
      mm.revert();
    };
  }, [sectionRef, centerStageRef]);

  return (
    <div ref={containerRef} className="w-full mt-10">
      <div data-chart-shell className="w-full will-change-transform">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="font-mono text-xs sm:text-sm tracking-widest uppercase text-[#2effb5]">
            Wzrost widoczności w sieci
          </span>
          <span className="font-mono text-xs uppercase sm:text-sm text-zinc-400">
            0 → Widoczność i własność
          </span>
        </div>

        <svg
          ref={svgRef}
          viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
          role="img"
          aria-label="Wykres wzrostu widoczności w sieci na prostej ukośnej z czterema ikonami. Konsultacja nic nie kosztuje."
          className="w-full overflow-visible select-none h-36 sm:h-44 md:h-48"
        >
          <line
            x1={AXIS_ORIGIN_X}
            y1={AXIS_ORIGIN_Y}
            x2={AXIS_ORIGIN_X}
            y2={AXIS_TOP_Y}
            stroke="#71717a"
            strokeWidth={2}
            strokeLinecap="round"
          />
          <line
            x1={AXIS_ORIGIN_X}
            y1={AXIS_ORIGIN_Y}
            x2={AXIS_RIGHT_X}
            y2={AXIS_ORIGIN_Y}
            stroke="#71717a"
            strokeWidth={2}
            strokeLinecap="round"
          />

          <text
            x={AXIS_ORIGIN_X - 14}
            y={AXIS_ORIGIN_Y + 6}
            textAnchor="end"
            className="font-mono text-base font-bold fill-[#2effb5]"
          >
            0
          </text>
          <text
            x={AXIS_ORIGIN_X - 14}
            y={AXIS_TOP_Y + 12}
            textAnchor="end"
            className="font-mono text-base uppercase fill-zinc-400"
          >
            ↑
          </text>

          <path
            d={STRAIGHT_DIAGONAL_PATH}
            fill="none"
            stroke="rgba(113, 113, 122, 0.45)"
            strokeWidth={1.75}
            strokeDasharray="5 5"
          />

          <path
            ref={pathRef}
            d={STRAIGHT_DIAGONAL_PATH}
            fill="none"
            stroke="#2effb5"
            strokeWidth={2.5}
            strokeLinecap="round"
          />

          <circle
            data-origin-ring
            cx={AXIS_ORIGIN_X}
            cy={AXIS_ORIGIN_Y}
            r={8}
            fill="none"
            stroke="#2effb5"
            strokeWidth={2}
          />

          {COMPANY_PROCESS_STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <g key={step.id}>
                <circle
                  data-icon-ring
                  cx={step.chartX}
                  cy={step.chartY}
                  r={22}
                  fill="none"
                  stroke="#2effb5"
                  strokeWidth={2.25}
                />
                <circle
                  data-icon-ring
                  cx={step.chartX}
                  cy={step.chartY}
                  r={22}
                  fill="none"
                  stroke="#2effb5"
                  strokeWidth={1.5}
                />
                <circle
                  cx={step.chartX}
                  cy={step.chartY}
                  r={22}
                  fill="#09090b"
                  stroke="#2effb5"
                  strokeWidth={2}
                />
                <g
                  transform={`translate(${step.chartX - 11}, ${step.chartY - 11})`}
                >
                  <Icon
                    size={22}
                    color="#2effb5"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </g>
              </g>
            );
          })}

          <circle
            ref={ballRef}
            cx={AXIS_ORIGIN_X}
            cy={AXIS_ORIGIN_Y}
            r={8}
            fill="#2effb5"
          />
        </svg>
      </div>

      <ol className="grid grid-cols-1 gap-4 mt-5 sm:grid-cols-2 lg:grid-cols-4">
        {COMPANY_PROCESS_STEPS.map((step) => (
          <li
            key={step.id}
            data-chart-tile
            className="relative p-4 overflow-hidden border rounded-xl border-zinc-800 bg-zinc-900/20 will-change-transform"
          >
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="font-mono text-xs font-bold text-[#2effb5]">
                {step.stepNumber}
              </span>
              <span className="font-mono text-xs text-zinc-400">
                {step.badge}
              </span>
            </div>
            <h3 className="text-sm font-semibold text-zinc-100">
              {step.title}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
              {step.description}
            </p>
          </li>
        ))}
      </ol>

      <p
        data-chart-summary
        className="mt-5 text-sm sm:text-base font-semibold text-[#2effb5] will-change-transform"
      >
        Konsultacja nic nie kosztuje
      </p>
    </div>
  );
}