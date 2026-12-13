// src/components/home/KeywordCoreStage.tsx
'use client';

import type React from 'react';
import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ChevronDown } from 'lucide-react';

interface Point2D {
  readonly x: number;
  readonly y: number;
}

interface PuzzlePieceDef {
  readonly id: number;
  readonly label: string;
  readonly path: string;
  readonly labelX: number;
  readonly labelY: number;
  readonly textRotationDeg: number;
  readonly midAngleDeg: number;
}

interface PieceRuntime {
  attached: boolean;
  isDragging: boolean;
  isSnapping: boolean;
  settled: boolean;
  x: number;
  y: number;
  rot: number;
  scale: number;
  floatPhase: number;
  floatSpeed: number;
}

const PUZZLE_LABELS: readonly string[] = [
  'Dostępna',
  'Lokalna',
  'Szybka',
  'Bezpieczna',
  'Widoczna',
  'Prosta',
  'Czytelna',
  'Mobilna',
] as const;

const AUTO_ASSEMBLE_ORDER: readonly number[] = [0, 4, 2, 6, 1, 5, 3, 7];

const VIEWBOX_SIZE = 640;
const CX = 320;
const CY = 320;
const INNER_RADIUS = 68;
const OUTER_RADIUS = 240;
const ORBIT_RADIUS_DESKTOP = 286;
const ORBIT_RADIUS_COMPACT = 276;
const LOOSE_SCALE = 0.56;

function fmt(n: number): string {
  return n.toFixed(2);
}

function polar(r: number, deg: number): Point2D {
  const rad = (deg * Math.PI) / 180;
  return {
    x: Number((CX + r * Math.cos(rad)).toFixed(2)),
    y: Number((CY + r * Math.sin(rad)).toFixed(2)),
  };
}

function radialPuzzleEdge(p1: Point2D, p2: Point2D, tabDir: 1 | -1): string {
  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  const len = Math.hypot(dx, dy);
  const tx = dx / len;
  const ty = dy / len;
  const nx = -ty * tabDir;
  const ny = tx * tabDir;
  const h = 18;

  const pt = (u: number, v: number): string =>
    `${fmt(p1.x + tx * len * u + nx * v)} ${fmt(p1.y + ty * len * u + ny * v)}`;

  return [
    `L ${pt(0.35, 0)}`,
    `C ${pt(0.43, 0)} ${pt(0.34, h)} ${pt(0.5, h)}`,
    `C ${pt(0.66, h)} ${pt(0.57, 0)} ${pt(0.65, 0)}`,
    `L ${fmt(p2.x)} ${fmt(p2.y)}`,
  ].join(' ');
}

function buildEightPieceRingDefs(): readonly PuzzlePieceDef[] {
  const defs: PuzzlePieceDef[] = [];

  for (let i = 0; i < 8; i += 1) {
    const a0 = -90 + i * 45;
    const a1 = a0 + 45;
    const aMid = a0 + 22.5;

    const pInnerStart = polar(INNER_RADIUS, a0);
    const pOuterStart = polar(OUTER_RADIUS, a0);
    const pOuterEnd = polar(OUTER_RADIUS, a1);
    const pInnerEnd = polar(INNER_RADIUS, a1);

    const path = [
      `M ${fmt(pInnerStart.x)} ${fmt(pInnerStart.y)}`,
      radialPuzzleEdge(pInnerStart, pOuterStart, 1),
      `A ${OUTER_RADIUS} ${OUTER_RADIUS} 0 0 1 ${fmt(pOuterEnd.x)} ${fmt(pOuterEnd.y)}`,
      radialPuzzleEdge(pOuterEnd, pInnerEnd, -1),
      `A ${INNER_RADIUS} ${INNER_RADIUS} 0 0 0 ${fmt(pInnerStart.x)} ${fmt(pInnerStart.y)}`,
      'Z',
    ].join(' ');

    const labelR = Math.round(INNER_RADIUS + (OUTER_RADIUS - INNER_RADIUS) * 0.54);
    const labelPos = polar(labelR, aMid);

    const norm = ((aMid % 360) + 360) % 360;
    const textRotationDeg = norm > 90 && norm < 270 ? aMid + 180 : aMid;

    defs.push({
      id: i,
      label: PUZZLE_LABELS[i],
      path,
      labelX: labelPos.x,
      labelY: labelPos.y,
      textRotationDeg: Number(textRotationDeg.toFixed(2)),
      midAngleDeg: aMid,
    });
  }

  return defs;
}

function getScatterOffset(
  piece: PuzzlePieceDef,
  isCompact: boolean
): { x: number; y: number; rot: number } {
  const orbitR = isCompact ? ORBIT_RADIUS_COMPACT : ORBIT_RADIUS_DESKTOP;
  const slotPos = polar(orbitR, piece.midAngleDeg);

  return {
    x: Number((slotPos.x - piece.labelX).toFixed(2)),
    y: Number((slotPos.y - piece.labelY).toFixed(2)),
    rot: (piece.id % 2 === 0 ? 1 : -1) * (5 + (piece.id % 3) * 2),
  };
}

function applyTileTransform(
  el: SVGGElement,
  piece: PuzzlePieceDef,
  tile: PieceRuntime
): void {
  const tx = tile.x.toFixed(1);
  const ty = tile.y.toFixed(1);
  const rot = tile.rot.toFixed(2);
  const sc = tile.scale.toFixed(3);
  const lx = fmt(piece.labelX);
  const ly = fmt(piece.labelY);
  const nlx = fmt(-piece.labelX);
  const nly = fmt(-piece.labelY);

  el.setAttribute(
    'transform',
    `translate(${tx} ${ty}) translate(${lx} ${ly}) rotate(${rot}) scale(${sc}) translate(${nlx} ${nly})`
  );
}

export function KeywordCoreStage() {
  const rawUid = useId();
  const uid = rawUid.replace(/:/g, '');

  const pieces = useMemo(() => buildEightPieceRingDefs(), []);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const ringPulseGroupRef = useRef<SVGGElement | null>(null);
  const svgCoreGroupRef = useRef<SVGGElement | null>(null);
  const coreOrbRef = useRef<SVGCircleElement | null>(null);
  const coreGlowRef = useRef<SVGCircleElement | null>(null);
  const pulseRingRef = useRef<SVGCircleElement | null>(null);
  const dockSlotRef = useRef<HTMLDivElement | null>(null);
  const dockLabelRef = useRef<HTMLSpanElement | null>(null);
  const scrollBallBtnRef = useRef<HTMLButtonElement | null>(null);
  const arrowIconRef = useRef<SVGSVGElement | null>(null);

  const pieceGroupRefs = useRef<(SVGGElement | null)[]>([]);
  const pieceFlashRefs = useRef<(SVGPathElement | null)[]>([]);
  const runtimeRef = useRef<PieceRuntime[]>([]);

  const releaseTlRef = useRef<gsap.core.Timeline | null>(null);
  const ringPulseTweenRef = useRef<gsap.core.Tween | null>(null);
  const idleHopTlRef = useRef<gsap.core.Timeline | null>(null);
  const dockDeltaYRef = useRef<number>(240);
  const isDockedRef = useRef<boolean>(false);

  const isVisibleRef = useRef<boolean>(false);
  const isInteractiveRef = useRef<boolean>(false);
  const isCompactRef = useRef<boolean>(false);
  const reducedMotionRef = useRef<boolean>(false);
  const mobileCursorRef = useRef<number>(0);
  const mobileTimerRef = useRef<number>(0.65);

  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const dragRef = useRef<{
    id: number | null;
    pointerId: number | null;
    startSvgX: number;
    startSvgY: number;
    startTileX: number;
    startTileY: number;
    scaleX: number;
    scaleY: number;
    rectLeft: number;
    rectTop: number;
  }>({
    id: null,
    pointerId: null,
    startSvgX: 0,
    startSvgY: 0,
    startTileX: 0,
    startTileY: 0,
    scaleX: 1,
    scaleY: 1,
    rectLeft: 0,
    rectTop: 0,
  });

  const [isDesktopGame, setIsDesktopGame] = useState<boolean>(false);
  const [attachedMask, setAttachedMask] = useState<boolean[]>(() =>
    pieces.map(() => false)
  );
  const [draggingId, setDraggingId] = useState<number | null>(null);
  const [hoveredSocketId, setHoveredSocketId] = useState<number | null>(null);
  const [isBallInteractive, setIsBallInteractive] = useState<boolean>(false);
  const [isReducedMotion, setIsReducedMotion] = useState<boolean>(false);

  const attachedCount = attachedMask.filter(Boolean).length;
  const isComplete = attachedCount === pieces.length;
  const ballInteractive =
    isComplete && (isBallInteractive || isReducedMotion);

  const measureDockDeltaY = useCallback((): number => {
    const stageEl = stageRef.current;
    const slotEl = dockSlotRef.current;
    if (!stageEl || !slotEl) return 240;

    const stageRect = stageEl.getBoundingClientRect();
    const slotRect = slotEl.getBoundingClientRect();

    const originY = stageRect.top + stageRect.height / 2;
    const targetY = slotRect.top + slotRect.height / 2;

    return Number((targetY - originY).toFixed(1));
  }, []);

  const handleScrollToNextSection = useCallback(() => {
    const heroSection = document.getElementById('hero');
    const nextEl = heroSection?.nextElementSibling;

    if (nextEl instanceof HTMLElement) {
      nextEl.scrollIntoView({
        behavior: reducedMotionRef.current ? 'auto' : 'smooth',
        block: 'start',
      });
      return;
    }

    window.scrollBy({
      top: window.innerHeight * 0.85,
      behavior: reducedMotionRef.current ? 'auto' : 'smooth',
    });
  }, []);

  useEffect(() => {
    const ringEl = ringPulseGroupRef.current;
    const svgCoreEl = svgCoreGroupRef.current;
    const ballBtnEl = scrollBallBtnRef.current;
    const labelEl = dockLabelRef.current;
    const arrowEl = arrowIconRef.current;
    const flashPaths = pieceFlashRefs.current.filter(
      (el): el is SVGPathElement => el !== null
    );

    releaseTlRef.current?.kill();
    releaseTlRef.current = null;
    ringPulseTweenRef.current?.kill();
    ringPulseTweenRef.current = null;
    idleHopTlRef.current?.kill();
    idleHopTlRef.current = null;
    isDockedRef.current = false;

    if (!isComplete) {
      if (ringEl) gsap.set(ringEl, { scale: 1, opacity: 1 });
      if (svgCoreEl) gsap.set(svgCoreEl, { opacity: 1 });
      if (ballBtnEl) {
        gsap.set(ballBtnEl, { x: 0, y: 0, scale: 0.9, opacity: 0, zIndex: 20 });
      }
      if (labelEl) gsap.set(labelEl, { opacity: 0, x: -8 });
      if (arrowEl) gsap.set(arrowEl, { opacity: 0, scale: 0.7 });
      if (flashPaths.length > 0) gsap.set(flashPaths, { opacity: 0 });
      return;
    }

    const deltaY = measureDockDeltaY();
    dockDeltaYRef.current = deltaY;

    if (reducedMotionRef.current) {
      isDockedRef.current = true;
      if (svgCoreEl) gsap.set(svgCoreEl, { opacity: 0 });
      if (ballBtnEl) {
        gsap.set(ballBtnEl, { x: 0, y: deltaY, scale: 1, opacity: 1, zIndex: 20 });
      }
      if (arrowEl) gsap.set(arrowEl, { opacity: 1, scale: 1 });
      if (labelEl) gsap.set(labelEl, { opacity: 1, x: 0, y: 0 });
      return;
    }

    if (ringEl && svgCoreEl && ballBtnEl) {
      gsap.set(ballBtnEl, { x: 0, y: 0, scale: 0.96, opacity: 0, zIndex: 20 });
      if (labelEl) gsap.set(labelEl, { opacity: 0, x: -8 });
      if (arrowEl) gsap.set(arrowEl, { opacity: 0, scale: 0.7 });

      const tl = gsap.timeline();
      releaseTlRef.current = tl;

      if (flashPaths.length > 0) {
        tl.to(
          flashPaths,
          {
            opacity: 0.52,
            duration: 0.24,
            stagger: 0.08,
            ease: 'power2.out',
          },
          '+=0.15'
        ).to(
          flashPaths,
          {
            opacity: 0,
            duration: 0.55,
            stagger: 0.06,
            ease: 'sine.inOut',
          },
          '-=0.45'
        );
      }

      tl.add(() => {
        const pulse = gsap.to(ringEl, {
          scale: 1.022,
          duration: 2.6,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          force3D: true,
        });
        ringPulseTweenRef.current = pulse;
        if (!isVisibleRef.current) pulse.pause();
      }, '-=0.3')
        .to(svgCoreEl, { opacity: 0, duration: 0.3, ease: 'power1.out' }, '-=0.15')
        .to(
          ballBtnEl,
          { opacity: 1, scale: 1, duration: 0.3, ease: 'power1.out', force3D: true },
          '<'
        )
        .to(ballBtnEl, {
          y: -28,
          scale: 1.08,
          duration: 0.85,
          ease: 'sine.out',
          force3D: true,
        })
        .to(ballBtnEl, {
          x: 0,
          y: deltaY,
          scale: 1,
          duration: 1.45,
          ease: 'power2.in',
          force3D: true,
          onUpdate: () => {
            const currentY = Number(gsap.getProperty(ballBtnEl, 'y'));
            if (currentY >= 6 && ballBtnEl.style.zIndex !== '0') {
              ballBtnEl.style.zIndex = '0';
            }
          },
        })
        .set(ballBtnEl, { zIndex: 20 })
        .add(() => {
          setIsBallInteractive(true);
        })
        .to(ballBtnEl, {
          y: deltaY - 14,
          duration: 0.62,
          ease: 'sine.out',
          force3D: true,
        })
        .to(ballBtnEl, {
          y: deltaY,
          duration: 0.62,
          ease: 'sine.in',
          force3D: true,
        })
        .to(
          arrowEl,
          { opacity: 1, scale: 1, duration: 0.45, ease: 'power2.out' },
          '-=0.35'
        )
        .to(
          labelEl,
          { opacity: 1, x: 0, y: 0, duration: 0.5, ease: 'power2.out', force3D: true },
          '-=0.25'
        )
        .add(() => {
          isDockedRef.current = true;
          const hop = gsap.timeline({ repeat: -1, repeatDelay: 2.8 });
          idleHopTlRef.current = hop;

          hop
            .to(ballBtnEl, {
              y: () => dockDeltaYRef.current - 8,
              duration: 0.85,
              ease: 'sine.out',
              force3D: true,
            })
            .to(ballBtnEl, {
              y: () => dockDeltaYRef.current,
              duration: 0.9,
              ease: 'sine.inOut',
              force3D: true,
            });

          if (!isVisibleRef.current) hop.pause();
        });

      if (!isVisibleRef.current) {
        tl.pause();
      }
    }

    const handleResize = () => {
      if (!isDockedRef.current || !ballBtnEl) return;
      const updatedY = measureDockDeltaY();
      dockDeltaYRef.current = updatedY;
      gsap.set(ballBtnEl, { x: 0, y: updatedY });
    };

    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      window.removeEventListener('resize', handleResize);
      releaseTlRef.current?.kill();
      releaseTlRef.current = null;
      ringPulseTweenRef.current?.kill();
      ringPulseTweenRef.current = null;
      idleHopTlRef.current?.kill();
      idleHopTlRef.current = null;
    };
  }, [isComplete, measureDockDeltaY]);

  const orderedPieces = useMemo(() => {
    return [...pieces].sort((a, b) => {
      const rank = (id: number) => {
        if (draggingId === id) return 3;
        return attachedMask[id] ? 1 : 2;
      };
      return rank(a.id) - rank(b.id);
    });
  }, [pieces, attachedMask, draggingId]);

  const triggerCorePulse = useCallback((strong = false) => {
    if (reducedMotionRef.current || !isVisibleRef.current) return;

    const ringEl = pulseRingRef.current;
    const orbEl = coreOrbRef.current;

    if (ringEl) {
      gsap.killTweensOf(ringEl);
      gsap.fromTo(
        ringEl,
        { attr: { r: 35 }, opacity: strong ? 0.85 : 0.55 },
        {
          attr: { r: strong ? INNER_RADIUS - 1 : INNER_RADIUS - 4 },
          opacity: 0,
          duration: strong ? 0.95 : 0.72,
          ease: 'power2.out',
        }
      );
    }

    if (orbEl) {
      gsap.killTweensOf(orbEl);
      gsap
        .timeline()
        .to(orbEl, {
          attr: { r: strong ? 42 : 38 },
          duration: 0.18,
          ease: 'power2.out',
        })
        .to(orbEl, {
          attr: { r: 34 },
          duration: 0.48,
          ease: 'sine.inOut',
        });
    }
  }, []);

  const syncAttachedMask = useCallback(() => {
    const nextMask = runtimeRef.current.map((t) => t.attached);
    if (!nextMask.every(Boolean)) setIsBallInteractive(false);
    setAttachedMask(nextMask);
  }, []);

  const snapPieceIntoSphere = useCallback(
    (id: number, animate = true) => {
      const tile = runtimeRef.current[id];
      const piece = pieces[id];
      const groupEl = pieceGroupRefs.current[id];
      if (!tile || !piece || tile.attached) return;

      tile.attached = true;
      tile.isDragging = false;
      tile.isSnapping = animate && !reducedMotionRef.current;
      tile.settled = false;

      const totalNow = runtimeRef.current.filter((t) => t.attached).length;
      const completedNow = totalNow === pieces.length;

      syncAttachedMask();
      triggerCorePulse(completedNow);

      gsap.killTweensOf(tile);

      if (!animate || reducedMotionRef.current) {
        tile.x = 0;
        tile.y = 0;
        tile.rot = 0;
        tile.scale = 1;
        tile.isSnapping = false;
        tile.settled = true;
        if (groupEl) applyTileTransform(groupEl, piece, tile);
        return;
      }

      const snapDuration = isInteractiveRef.current ? 0.48 : 0.76;

      gsap.to(tile, {
        x: 0,
        y: 0,
        rot: 0,
        scale: 1,
        duration: snapDuration,
        ease: 'back.out(1.3)',
        onUpdate: () => {
          const el = pieceGroupRefs.current[id];
          if (el) applyTileTransform(el, piece, tile);
        },
        onComplete: () => {
          tile.x = 0;
          tile.y = 0;
          tile.rot = 0;
          tile.scale = 1;
          tile.isSnapping = false;
          tile.settled = true;
          const el = pieceGroupRefs.current[id];
          if (el) applyTileTransform(el, piece, tile);
        },
      });
    },
    [pieces, syncAttachedMask, triggerCorePulse]
  );

  useEffect(() => {
    const rootEl = rootRef.current;
    if (!rootEl) return;

    const desktopMedia = window.matchMedia(
      '(min-width: 1024px) and (pointer: fine)'
    );
    const compactMedia = window.matchMedia('(max-width: 639px)');
    const reducedMedia = window.matchMedia('(prefers-reduced-motion: reduce)');

    const initRuntime = () => {
      releaseTlRef.current?.kill();
      releaseTlRef.current = null;
      ringPulseTweenRef.current?.kill();
      ringPulseTweenRef.current = null;
      idleHopTlRef.current?.kill();
      idleHopTlRef.current = null;
      isDockedRef.current = false;

      const desktop = desktopMedia.matches;
      const compact = compactMedia.matches;
      const reduced = reducedMedia.matches;

      isInteractiveRef.current = desktop && !reduced;
      isCompactRef.current = compact;
      reducedMotionRef.current = reduced;
      setIsDesktopGame(desktop && !reduced);
      setIsReducedMotion(reduced);

      mobileCursorRef.current = 0;
      mobileTimerRef.current = 0.65;

      runtimeRef.current.forEach((t) => gsap.killTweensOf(t));

      runtimeRef.current = pieces.map((piece) => {
        const preAttached = reduced;
        const scatter = getScatterOffset(piece, compact);

        return {
          attached: preAttached,
          isDragging: false,
          isSnapping: false,
          settled: preAttached,
          x: preAttached ? 0 : scatter.x,
          y: preAttached ? 0 : scatter.y,
          rot: preAttached ? 0 : scatter.rot,
          scale: preAttached ? 1 : LOOSE_SCALE,
          floatPhase: piece.id * 1.05,
          floatSpeed: 0.6 + (piece.id % 4) * 0.14,
        };
      });

      runtimeRef.current.forEach((tile, idx) => {
        const el = pieceGroupRefs.current[idx];
        const piece = pieces[idx];
        if (el && piece) applyTileTransform(el, piece, tile);
      });

      setAttachedMask(runtimeRef.current.map((t) => t.attached));
    };

    initRuntime();

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? false;
        isVisibleRef.current = visible;

        if (visible) {
          releaseTlRef.current?.play();
          ringPulseTweenRef.current?.play();
          idleHopTlRef.current?.play();
        } else {
          releaseTlRef.current?.pause();
          ringPulseTweenRef.current?.pause();
          idleHopTlRef.current?.pause();
        }
      },
      { threshold: 0.2 }
    );
    intersectionObserver.observe(rootEl);

    const handleWindowMouseMove = (event: MouseEvent) => {
      if (!isInteractiveRef.current || !isVisibleRef.current) return;
      mouseRef.current.targetX = (event.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.targetY = (event.clientY / window.innerHeight) * 2 - 1;
    };

    window.addEventListener('mousemove', handleWindowMouseMove, {
      passive: true,
    });
    desktopMedia.addEventListener('change', initRuntime);
    compactMedia.addEventListener('change', initRuntime);
    reducedMedia.addEventListener('change', initRuntime);

    let rafId = 0;
    let elapsed = 0;
    let lastTime = performance.now();

    const renderFrame = (now: number) => {
      rafId = window.requestAnimationFrame(renderFrame);

      if (!isVisibleRef.current) {
        lastTime = now;
        return;
      }

      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      elapsed += dt;

      const mouse = mouseRef.current;
      const reduced = reducedMotionRef.current;

      if (!reduced) {
        if (isInteractiveRef.current) {
          mouse.x += (mouse.targetX - mouse.x) * 0.06;
          mouse.y += (mouse.targetY - mouse.y) * 0.06;
        } else if (mobileCursorRef.current < AUTO_ASSEMBLE_ORDER.length) {
          mobileTimerRef.current -= dt;
          if (mobileTimerRef.current <= 0) {
            while (mobileCursorRef.current < AUTO_ASSEMBLE_ORDER.length) {
              const nextId = AUTO_ASSEMBLE_ORDER[mobileCursorRef.current];
              mobileCursorRef.current += 1;
              if (
                nextId !== undefined &&
                !runtimeRef.current[nextId]?.attached
              ) {
                snapPieceIntoSphere(nextId, true);
                break;
              }
            }
            mobileTimerRef.current = 0.56;
          }
        }
      }

      runtimeRef.current.forEach((tile, idx) => {
        if (tile.settled || tile.isDragging || tile.isSnapping || tile.attached) {
          return;
        }

        const el = pieceGroupRefs.current[idx];
        const piece = pieces[idx];
        if (!el || !piece || reduced) return;

        const scatter = getScatterOffset(piece, isCompactRef.current);
        const bobX = Math.cos(elapsed * tile.floatSpeed + tile.floatPhase) * 4.5;
        const bobY =
          Math.sin(elapsed * tile.floatSpeed * 1.15 + tile.floatPhase) * 5.5;

        const parallaxX = isInteractiveRef.current ? mouse.x * 10 : 0;
        const parallaxY = isInteractiveRef.current ? mouse.y * 8 : 0;

        const desiredX = scatter.x + bobX + parallaxX;
        const desiredY = scatter.y + bobY + parallaxY;
        const lerp = Math.min(1, dt * 4.5);

        tile.x += (desiredX - tile.x) * lerp;
        tile.y += (desiredY - tile.y) * lerp;
        tile.rot +=
          (scatter.rot +
            Math.sin(elapsed * 0.8 + tile.floatPhase) * 2.5 -
            tile.rot) *
          lerp;
        tile.scale += (LOOSE_SCALE - tile.scale) * lerp;

        applyTileTransform(el, piece, tile);
      });
    };

    if (!reducedMotionRef.current) {
      rafId = window.requestAnimationFrame(renderFrame);
    }

    const gsapCtx = gsap.context(() => {
      if (!reducedMotionRef.current && coreGlowRef.current) {
        gsap.to(coreGlowRef.current, {
          opacity: 0.72,
          attr: { r: 64 },
          duration: 2.2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
    }, rootRef);

    return () => {
      window.cancelAnimationFrame(rafId);
      releaseTlRef.current?.kill();
      ringPulseTweenRef.current?.kill();
      idleHopTlRef.current?.kill();
      intersectionObserver.disconnect();
      window.removeEventListener('mousemove', handleWindowMouseMove);
      desktopMedia.removeEventListener('change', initRuntime);
      compactMedia.removeEventListener('change', initRuntime);
      reducedMedia.removeEventListener('change', initRuntime);
      runtimeRef.current.forEach((t) => gsap.killTweensOf(t));
      gsapCtx.revert();
    };
  }, [pieces, snapPieceIntoSphere]);

  useEffect(() => {
    runtimeRef.current.forEach((tile, idx) => {
      const el = pieceGroupRefs.current[idx];
      const piece = pieces[idx];
      if (el && piece) applyTileTransform(el, piece, tile);
    });
  }, [orderedPieces, pieces]);

  const isNearSnapZone = useCallback(
    (id: number, x: number, y: number): boolean => {
      const piece = pieces[id];
      if (!piece) return false;

      const distToOwnSocket = Math.hypot(x, y);
      const distToCore = Math.hypot(
        piece.labelX + x - CX,
        piece.labelY + y - CY
      );

      return distToOwnSocket <= 88 || distToCore <= OUTER_RADIUS * 0.92;
    },
    [pieces]
  );

  const handlePiecePointerDown = useCallback(
    (id: number, event: React.PointerEvent<SVGPathElement>) => {
      const tile = runtimeRef.current[id];
      const piece = pieces[id];
      const svgEl = svgRef.current;
      if (!tile || !piece || tile.attached || !svgEl) return;

      if (!isInteractiveRef.current) {
        snapPieceIntoSphere(id, true);
        return;
      }

      event.preventDefault();
      event.stopPropagation();

      const rect = svgEl.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const scaleX = VIEWBOX_SIZE / rect.width;
      const scaleY = VIEWBOX_SIZE / rect.height;
      const startSvgX = (event.clientX - rect.left) * scaleX;
      const startSvgY = (event.clientY - rect.top) * scaleY;

      svgEl.setPointerCapture(event.pointerId);

      gsap.killTweensOf(tile);
      tile.isDragging = true;
      tile.isSnapping = false;
      tile.settled = false;

      gsap.to(tile, {
        rot: 0,
        scale: 1,
        duration: 0.16,
        ease: 'power2.out',
        onUpdate: () => {
          const el = pieceGroupRefs.current[id];
          if (el) applyTileTransform(el, piece, tile);
        },
      });

      dragRef.current = {
        id,
        pointerId: event.pointerId,
        startSvgX,
        startSvgY,
        startTileX: tile.x,
        startTileY: tile.y,
        scaleX,
        scaleY,
        rectLeft: rect.left,
        rectTop: rect.top,
      };

      setDraggingId(id);
      setHoveredSocketId(isNearSnapZone(id, tile.x, tile.y) ? id : null);
    },
    [isNearSnapZone, pieces, snapPieceIntoSphere]
  );

  const handleSvgPointerMove = useCallback(
    (event: React.PointerEvent<SVGSVGElement>) => {
      const drag = dragRef.current;
      if (drag.id === null || drag.pointerId !== event.pointerId) return;

      const tile = runtimeRef.current[drag.id];
      const piece = pieces[drag.id];
      const groupEl = pieceGroupRefs.current[drag.id];
      if (!tile || !piece || !tile.isDragging) return;

      const curSvgX = (event.clientX - drag.rectLeft) * drag.scaleX;
      const curSvgY = (event.clientY - drag.rectTop) * drag.scaleY;

      const rawX = drag.startTileX + (curSvgX - drag.startSvgX);
      const rawY = drag.startTileY + (curSvgY - drag.startSvgY);

      const minX = 24 - piece.labelX;
      const maxX = VIEWBOX_SIZE - 24 - piece.labelX;
      const minY = 24 - piece.labelY;
      const maxY = VIEWBOX_SIZE - 24 - piece.labelY;

      tile.x = Math.max(minX, Math.min(maxX, rawX));
      tile.y = Math.max(minY, Math.min(maxY, rawY));

      if (groupEl) {
        applyTileTransform(groupEl, piece, tile);
      }

      const near = isNearSnapZone(drag.id, tile.x, tile.y);
      setHoveredSocketId((prev) => {
        const next = near ? drag.id : null;
        return prev === next ? prev : next;
      });
    },
    [isNearSnapZone, pieces]
  );

  const handleSvgPointerUp = useCallback(
    (event: React.PointerEvent<SVGSVGElement>) => {
      const drag = dragRef.current;
      if (drag.id === null || drag.pointerId !== event.pointerId) return;

      const id = drag.id;
      const tile = runtimeRef.current[id];

      dragRef.current.id = null;
      dragRef.current.pointerId = null;

      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }

      if (tile && tile.isDragging) {
        tile.isDragging = false;
        gsap.killTweensOf(tile);

        if (isNearSnapZone(id, tile.x, tile.y)) {
          snapPieceIntoSphere(id, true);
        }
      }

      setDraggingId(null);
      setHoveredSocketId(null);
    },
    [isNearSnapZone, snapPieceIntoSphere]
  );

  return (
    <div
      ref={rootRef}
      className="relative flex flex-col items-center w-full select-none"
    >
      {/* Górna scena z kulą puzzli i punktem startowym jądra */}
      <div
        ref={stageRef}
        className="relative flex items-center justify-center w-full max-w-[400px] sm:max-w-[480px] lg:max-w-[520px] aspect-square mx-auto"
      >
        <svg
          ref={svgRef}
          aria-hidden="true"
          viewBox={`0 0 ${VIEWBOX_SIZE} ${VIEWBOX_SIZE}`}
          onPointerMove={handleSvgPointerMove}
          onPointerUp={handleSvgPointerUp}
          onPointerCancel={handleSvgPointerUp}
          className={`relative z-10 w-full h-full overflow-visible select-none ${
            draggingId !== null ? 'cursor-grabbing' : ''
          }`}
        >
          <defs>
            <radialGradient id={`${uid}-core-glow`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#2effb5" stopOpacity="0.45" />
              <stop offset="55%" stopColor="#2effb5" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#2effb5" stopOpacity="0" />
            </radialGradient>

            <radialGradient id={`${uid}-core-orb`} cx="36%" cy="32%" r="68%">
              <stop offset="0%" stopColor="#5cffc4" stopOpacity="0.92" />
              <stop offset="42%" stopColor="#2effb5" stopOpacity="0.82" />
              <stop offset="78%" stopColor="#065f46" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#042f2e" stopOpacity="0.98" />
            </radialGradient>

            <radialGradient
              id={`${uid}-tile-complete`}
              gradientUnits="userSpaceOnUse"
              cx={CX - 80}
              cy={CY - 85}
              r={340}
            >
              <stop offset="0%" stopColor="#285245" />
              <stop offset="55%" stopColor="#102821" />
              <stop offset="100%" stopColor="#06120e" />
            </radialGradient>

            <radialGradient
              id={`${uid}-tile-attached`}
              gradientUnits="userSpaceOnUse"
              cx={CX - 80}
              cy={CY - 85}
              r={340}
            >
              <stop offset="0%" stopColor="#1e352e" />
              <stop offset="55%" stopColor="#101a17" />
              <stop offset="100%" stopColor="#09090b" />
            </radialGradient>

            <radialGradient
              id={`${uid}-tile-loose`}
              gradientUnits="userSpaceOnUse"
              cx={CX - 65}
              cy={CY - 70}
              r={350}
            >
              <stop offset="0%" stopColor="#27272c" />
              <stop offset="60%" stopColor="#151518" />
              <stop offset="100%" stopColor="#09090b" />
            </radialGradient>
          </defs>

          <g
            ref={ringPulseGroupRef}
            style={{
              transformOrigin: `${CX}px ${CY}px`,
              willChange: isComplete ? 'transform' : 'auto',
            }}
          >
            <g
              className={`pointer-events-none transition-opacity duration-500 ${
                isComplete ? 'opacity-0' : 'opacity-100'
              }`}
            >
              <circle
                cx={CX}
                cy={CY}
                r={OUTER_RADIUS}
                fill="rgba(9, 14, 13, 0.3)"
                stroke="#2effb5"
                strokeOpacity={hoveredSocketId !== null ? 0.5 : 0.22}
                strokeWidth="1.5"
                strokeDasharray="6 7"
              />
              {pieces.map((piece) => {
                const isTarget = hoveredSocketId === piece.id;
                if (attachedMask[piece.id]) return null;

                return (
                  <path
                    key={`socket-${piece.id}`}
                    d={piece.path}
                    fill={isTarget ? 'rgba(46, 255, 181, 0.16)' : 'none'}
                    stroke="#2effb5"
                    strokeOpacity={isTarget ? 0.92 : 0.16}
                    strokeWidth={isTarget ? 2.4 : 1.1}
                    strokeDasharray={isTarget ? 'none' : '4 5'}
                  />
                );
              })}
            </g>

            {orderedPieces.map((piece) => {
              const isAttached = attachedMask[piece.id] ?? false;
              const isDragging = draggingId === piece.id;
              const isLoose = !isAttached;

              const fillUrl = isComplete
                ? `url(#${uid}-tile-complete)`
                : isAttached || isDragging
                  ? `url(#${uid}-tile-attached)`
                  : `url(#${uid}-tile-loose)`;

              return (
                <g
                  key={piece.id}
                  ref={(el) => {
                    pieceGroupRefs.current[piece.id] = el;
                  }}
                >
                  <path
                    d={piece.path}
                    fill={fillUrl}
                    stroke={
                      isComplete || isDragging || isAttached
                        ? '#2effb5'
                        : '#5d6663'
                    }
                    strokeOpacity={
                      isComplete
                        ? 0.55
                        : isDragging
                          ? 1
                          : isAttached
                            ? 0.65
                            : 0.84
                    }
                    strokeWidth={
                      isComplete
                        ? 1.35
                        : isDragging
                          ? 2.6
                          : isAttached
                            ? 1.6
                            : 1.5
                    }
                    strokeLinejoin="round"
                    onPointerDown={(e) => handlePiecePointerDown(piece.id, e)}
                    style={{
                      touchAction: isDesktopGame && isLoose ? 'none' : 'pan-y',
                    }}
                    className={`transition-[stroke-opacity] duration-500 ${
                      isLoose
                        ? isDesktopGame
                          ? isDragging
                            ? 'cursor-grabbing'
                            : 'cursor-grab hover:stroke-[#2effb5]'
                          : 'cursor-pointer'
                        : 'pointer-events-none'
                    }`}
                  />

                  <text
                    x={fmt(piece.labelX)}
                    y={fmt(piece.labelY)}
                    transform={`rotate(${fmt(piece.textRotationDeg)} ${fmt(piece.labelX)} ${fmt(piece.labelY)})`}
                    textAnchor="middle"
                    dominantBaseline="central"
                    className={`pointer-events-none select-none font-mono font-bold ${
                      isComplete
                        ? 'fill-[#c7ffeb]'
                        : isAttached || isDragging
                          ? 'fill-[#f1f3f2]'
                          : 'fill-[#f1f3f2]'
                    }`}
                    style={{ fontSize: '17.5px', letterSpacing: '0.02em' }}
                  >
                    {piece.label}
                  </text>
                </g>
              );
            })}

            <g className="pointer-events-none">
              {pieces.map((piece) => (
                <path
                  key={`flash-${piece.id}`}
                  ref={(el) => {
                    pieceFlashRefs.current[piece.id] = el;
                  }}
                  d={piece.path}
                  fill="#2effb5"
                  opacity={0}
                />
              ))}
            </g>

            <circle
              cx={CX}
              cy={CY}
              r={OUTER_RADIUS}
              fill="none"
              stroke="#2effb5"
              strokeOpacity="0.9"
              strokeWidth="2"
              className={`pointer-events-none transition-opacity duration-500 ${
                isComplete ? 'opacity-100' : 'opacity-0'
              }`}
            />
            <circle
              cx={CX}
              cy={CY}
              r={INNER_RADIUS}
              fill="none"
              stroke="#2effb5"
              strokeOpacity={isComplete ? 0.72 : 0.35}
              strokeWidth="1.5"
              className="pointer-events-none transition-[stroke-opacity] duration-500"
            />
          </g>

          <g ref={svgCoreGroupRef} className="pointer-events-none">
            <circle
              ref={coreGlowRef}
              cx={CX}
              cy={CY}
              r={54}
              fill={`url(#${uid}-core-glow)`}
              opacity={0.5}
            />
            <circle
              ref={pulseRingRef}
              cx={CX}
              cy={CY}
              r={36}
              fill="none"
              stroke="#2effb5"
              strokeWidth="1.6"
              opacity={0}
            />
            <circle
              ref={coreOrbRef}
              cx={CX}
              cy={CY}
              r={34}
              fill={`url(#${uid}-core-orb)`}
              stroke="#2effb5"
              strokeOpacity={0.85}
              strokeWidth="1.5"
            />
          </g>
        </svg>

        {/* Uwolnione jądro-przycisk: cel 48×48px (WCAG 2.5.8) */}
        <button
          ref={scrollBallBtnRef}
          type="button"
          onClick={handleScrollToNextSection}
          disabled={!ballInteractive}
          tabIndex={ballInteractive ? 0 : -1}
          aria-label="Przewiń niżej do kolejnej sekcji"
          className={`absolute left-1/2 top-1/2 -ml-6 -mt-6 z-20 flex items-center justify-center w-12 h-12 rounded-full border border-[#2effb5]/90 opacity-0 will-change-transform transition-shadow duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--md-sys-color-surface)] ${
            ballInteractive
              ? 'pointer-events-auto cursor-pointer hover:shadow-[0_0_26px_rgba(46,255,181,0.55)]'
              : 'pointer-events-none'
          }`}
          style={{
            background:
              'radial-gradient(circle at 36% 32%, rgba(92,255,196,0.92) 0%, rgba(46,255,181,0.82) 42%, rgba(6,95,70,0.95) 78%, rgba(4,47,46,0.98) 100%)',
            boxShadow: '0 0 18px rgba(46,255,181,0.32)',
          }}
        >
          <ChevronDown
            ref={arrowIconRef}
            className="w-5 h-5 opacity-0 text-[var(--md-sys-color-on-primary)]"
            strokeWidth={2.5}
            aria-hidden="true"
          />
        </button>
      </div>

      {/* Dolny pasek dokowania — na mobile napis pod kulką, na desktopie obok */}
      <div className="flex items-center justify-center w-full min-h-[var(--md-sys-target-comfortable)] mt-4 lg:mt-6">
        <div className="relative flex flex-col items-center justify-center lg:flex-row">
          <div
            ref={dockSlotRef}
            aria-hidden="true"
            className="w-12 h-12 shrink-0"
          />
          <span
            ref={dockLabelRef}
            aria-hidden="true"
            className="mt-2.5 font-mono uppercase opacity-0 select-none md-label-sm whitespace-nowrap text-[var(--md-sys-color-on-surface-muted)] lg:mt-0 lg:ml-3 lg:absolute lg:left-full"
          >
            Przewiń niżej
          </span>
        </div>
      </div>
    </div>
  );
}
