// src/hooks/header/useSteeringWheel.ts
'use client';

import { useRef, useState, useCallback, useEffect } from 'react';
import gsap from 'gsap';

interface UseSteeringWheelProps {
  totalItems: number;
  isListening: boolean;
}

function normalizeAngleDeg(angle: number): number {
  return ((angle % 360) + 360) % 360;
}

export function useSteeringWheel({
  totalItems,
  isListening,
}: UseSteeringWheelProps) {
  const wheelCenterRef = useRef<HTMLDivElement | null>(null);
  const rotationValueRef = useRef<number>(0);
  const isDraggingRef = useRef<boolean>(false);
  const dragStartAngleRef = useRef<number>(0);
  const dragStartRotationRef = useRef<number>(0);
  const isWheelLockedRef = useRef<boolean>(false);

  const [rotationDeg, setRotationDeg] = useState<number>(0);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const stepAngle = 360 / totalItems;

  const computeIndexFromAngle = useCallback(
    (angle: number) => {
      const topAlignmentAngle = normalizeAngleDeg(-angle);
      const rawIndex = Math.round(topAlignmentAngle / stepAngle);
      return ((rawIndex % totalItems) + totalItems) % totalItems;
    },
    [stepAngle, totalItems]
  );

  const applyRotation = useCallback(
    (nextAngle: number) => {
      rotationValueRef.current = nextAngle;
      setRotationDeg(nextAngle);
      setActiveIndex(computeIndexFromAngle(nextAngle));
    },
    [computeIndexFromAngle]
  );

  const snapToIndex = useCallback(
    (targetIndex: number) => {
      gsap.killTweensOf(rotationValueRef);

      const currentAngle = rotationValueRef.current;
      const desiredAngleMod = normalizeAngleDeg(-(targetIndex * stepAngle));
      const currentAngleMod = normalizeAngleDeg(currentAngle);

      let shortestDelta = desiredAngleMod - currentAngleMod;
      if (shortestDelta > 180) shortestDelta -= 360;
      if (shortestDelta < -180) shortestDelta += 360;

      const finalTargetAngle = currentAngle + shortestDelta;
      const animationState = { angle: currentAngle };

      gsap.to(animationState, {
        angle: finalTargetAngle,
        duration: 0.68,
        ease: 'back.out(1.2)',
        onUpdate: () => applyRotation(animationState.angle),
      });
    },
    [stepAngle, applyRotation]
  );

  const stepNext = useCallback(() => {
    const nextIdx = (activeIndex + 1) % totalItems;
    snapToIndex(nextIdx);
  }, [activeIndex, totalItems, snapToIndex]);

  const stepPrev = useCallback(() => {
    const prevIdx = (activeIndex - 1 + totalItems) % totalItems;
    snapToIndex(prevIdx);
  }, [activeIndex, totalItems, snapToIndex]);

  const getPointerAngleDeg = (clientX: number, clientY: number): number => {
    const centerEl = wheelCenterRef.current;
    if (!centerEl) return 0;

    const rect = centerEl.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    return (Math.atan2(clientY - centerY, clientX - centerX) * 180) / Math.PI;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as Element).closest('button, a, [data-wheel-btn]')) return;

    gsap.killTweensOf(rotationValueRef);
    isDraggingRef.current = true;
    dragStartAngleRef.current = getPointerAngleDeg(e.clientX, e.clientY);
    dragStartRotationRef.current = rotationValueRef.current;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;

    const currentPointerAngle = getPointerAngleDeg(e.clientX, e.clientY);
    let angleDiff = currentPointerAngle - dragStartAngleRef.current;
    if (angleDiff > 180) angleDiff -= 360;
    if (angleDiff < -180) angleDiff += 360;

    applyRotation(dragStartRotationRef.current + angleDiff);
  };

  const handlePointerUp = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;

    const nearestIndex = computeIndexFromAngle(rotationValueRef.current);
    snapToIndex(nearestIndex);
  };

  useEffect(() => {
    if (!isListening) return;

    let wheelUnlockTimer: ReturnType<typeof setTimeout> | null = null;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      e.stopPropagation();

      if (isDraggingRef.current || isWheelLockedRef.current) return;

      const delta =
        Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (Math.abs(delta) < 15) return;

      isWheelLockedRef.current = true;

      if (delta > 0) {
        stepNext();
      } else {
        stepPrev();
      }

      wheelUnlockTimer = setTimeout(() => {
        isWheelLockedRef.current = false;
      }, 360);
    };

    const handleTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      e.stopPropagation();
    };

    window.addEventListener('wheel', handleWheel, {
      passive: false,
      capture: true,
    });
    window.addEventListener('touchmove', handleTouchMove, {
      passive: false,
      capture: true,
    });

    return () => {
      window.removeEventListener('wheel', handleWheel, { capture: true });
      window.removeEventListener('touchmove', handleTouchMove, {
        capture: true,
      });
      if (wheelUnlockTimer) clearTimeout(wheelUnlockTimer);
      isWheelLockedRef.current = false;
    };
  }, [isListening, stepNext, stepPrev]);

  useEffect(() => {
    if (!isListening) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.repeat) return;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        stepNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        stepPrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isListening, stepNext, stepPrev]);

  return {
    wheelCenterRef,
    rotationDeg,
    activeIndex,
    stepAngle,
    snapToIndex,
    stepNext,
    stepPrev,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
  };
}