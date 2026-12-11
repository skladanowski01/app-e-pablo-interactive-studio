// src/lib/blog/flyHeartAnimation.ts
'use client';

import gsap from 'gsap';

function findNotebookTarget(): HTMLElement | null {
  const byAttr = document.querySelector<HTMLElement>(
    '[data-notebook-target="true"]'
  );
  if (byAttr) return byAttr;

  const buttons = Array.from(document.querySelectorAll<HTMLElement>('button'));
  return (
    buttons.find((btn) =>
      (btn.textContent ?? '').toLowerCase().includes('notatnik')
    ) ?? null
  );
}

function getTargetCenter(fallbackRect: DOMRect): { x: number; y: number } {
  const targetEl = findNotebookTarget();
  if (!targetEl) {
    return {
      x: fallbackRect.left + fallbackRect.width / 2 + 160,
      y: Math.max(40, fallbackRect.top - 140),
    };
  }

  const endRect = targetEl.getBoundingClientRect();
  return {
    x: endRect.left + endRect.width / 2,
    y: endRect.top + endRect.height / 2,
  };
}

export function launchFlyingHeart(
  startRect: DOMRect,
  onArrive: () => void
): void {
  if (typeof window === 'undefined') {
    onArrive();
    return;
  }

  const prefersReduced = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  if (prefersReduced) {
    onArrive();
    return;
  }

  const startX = startRect.left + startRect.width / 2;
  const startY = startRect.top + startRect.height / 2;
  const target = getTargetCenter(startRect);

  const wrapper = document.createElement('div');
  wrapper.setAttribute('aria-hidden', 'true');
  wrapper.style.position = 'fixed';
  wrapper.style.left = '0px';
  wrapper.style.top = '0px';
  wrapper.style.zIndex = '90';
  wrapper.style.pointerEvents = 'none';
  document.body.appendChild(wrapper);

  gsap.set(wrapper, {
    x: startX,
    y: startY,
    xPercent: -50,
    yPercent: -50,
  });

  const heartNode = document.createElement('div');
  heartNode.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="#2effb5" stroke="#a7f3d0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`;
  heartNode.style.filter =
    'drop-shadow(0 0 10px rgba(46, 255, 181, 0.9)) drop-shadow(0 0 22px rgba(167, 243, 208, 0.55))';
  wrapper.appendChild(heartNode);

  const direction = Math.random() > 0.5 ? 1 : -1;
  const midX = (startX + target.x) * 0.5 + direction * (40 + Math.random() * 40);
  const midY = (startY + target.y) * 0.5 - 35 - Math.random() * 25;

  let finished = false;
  const complete = () => {
    if (finished) return;
    finished = true;
    wrapper.remove();
    onArrive();
  };

  const tl = gsap.timeline({ onComplete: complete });

  tl.to(heartNode, {
    scale: 1.75,
    rotation: direction * 180,
    duration: 0.22,
    ease: 'power2.out',
  })
    .to(
      wrapper,
      {
        x: midX,
        y: midY,
        duration: 0.34,
        ease: 'sine.inOut',
      },
      '-=0.1'
    )
    .to(
      heartNode,
      {
        scale: 1.95,
        rotation: direction * 360,
        duration: 0.34,
        ease: 'sine.inOut',
      },
      '<'
    )
    .to(wrapper, {
      x: () => getTargetCenter(startRect).x,
      y: () => getTargetCenter(startRect).y,
      duration: 0.34,
      ease: 'power2.inOut',
    })
    .to(
      heartNode,
      {
        scale: 0.35,
        opacity: 0.2,
        rotation: direction * 540,
        duration: 0.34,
        ease: 'power3.in',
      },
      '<'
    );
}
