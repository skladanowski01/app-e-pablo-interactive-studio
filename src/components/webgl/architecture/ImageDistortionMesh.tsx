'use client';

// SRP: Obsługa płótna WebGL z shaderem falistego zniekształcenia (Distortion)
// i aberracją chromatyczną RGB na kartach projektów Three.js.

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * 1. KOD SHADERÓW GLSL
 */

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  uniform sampler2D uTexture;
  uniform float uHover;
  uniform float uTime;
  varying vec2 vUv;

  void main() {
    float wave = sin(vUv.y * 12.0 + uTime * 3.0) * 0.02 * uHover;
    vec2 distortedUv = vec2(vUv.x + wave, vUv.y);

    float r = texture2D(uTexture, distortedUv + vec2(wave * 0.05, 0.0)).r;
    float g = texture2D(uTexture, distortedUv).g;
    float b = texture2D(uTexture, distortedUv - vec2(wave * 0.05, 0.0)).b;

    gl_FragColor = vec4(r, g, b, 1.0);
  }
`;

/**
 * 2. TYPY I INTERFEJSY
 */
interface Props {
  imageSrc: string;
  isHovered: boolean;
  alt: string;
}

interface DistortionSceneContext {
  scene: THREE.Scene;
  camera: THREE.OrthographicCamera;
  renderer: THREE.WebGLRenderer;
  mesh: THREE.Mesh;
  geometry: THREE.PlaneGeometry;
  material: THREE.ShaderMaterial;
  texture: THREE.Texture;
}

/**
 * 3. INICJALIZACJA ŚRODOWISKA
 */
function createOrthographicEnvironment(container: HTMLElement) {
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: false,
    powerPreference: 'high-performance',
  });

  const width = Math.max(container.clientWidth, 1);
  const height = Math.max(container.clientHeight, 1);

  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));

  return { scene, camera, renderer };
}

function createDistortionTexture(imageSrc: string): THREE.Texture {
  const loader = new THREE.TextureLoader();
  const texture = loader.load(imageSrc);
  texture.minFilter = THREE.LinearFilter;
  texture.generateMipmaps = false;
  return texture;
}

function createDistortionMesh(texture: THREE.Texture) {
  const geometry = new THREE.PlaneGeometry(2, 2);

  const material = new THREE.ShaderMaterial({
    uniforms: {
      uTexture: { value: texture },
      uHover: { value: 0 },
      uTime: { value: 0 },
    },
    vertexShader: VERTEX_SHADER,
    fragmentShader: FRAGMENT_SHADER,
    transparent: true,
  });

  const mesh = new THREE.Mesh(geometry, material);
  return { mesh, geometry, material };
}

function setupResizeHandler(container: HTMLElement, renderer: THREE.WebGLRenderer): () => void {
  const resizeObserver = new ResizeObserver((entries) => {
    for (const entry of entries) {
      const width = Math.max(Math.floor(entry.contentRect.width), 1);
      const height = Math.max(Math.floor(entry.contentRect.height), 1);
      renderer.setSize(width, height, false);
    }
  });

  resizeObserver.observe(container);
  return () => resizeObserver.disconnect();
}

/**
 * 4. PĘTLA RENDEROWANIA (Natywny czas bez THREE.Clock i bez importów Timer)
 */
function startDistortionRenderLoop(
  ctx: DistortionSceneContext,
  hoverRef: React.RefObject<number>,
  prefersReducedMotion: boolean
): () => void {
  let animationFrameId: number;
  let startTime: number | null = null;

  const animate = (timestamp: number) => {
    animationFrameId = requestAnimationFrame(animate);

    // Zapamiętanie momentu startu pętli
    if (startTime === null) startTime = timestamp;

    // Przeliczenie milisekund na sekundy (dokładnie to, co robił clock / timer)
    const elapsedTime = (timestamp - startTime) * 0.001;

    if (!prefersReducedMotion) {
      ctx.material.uniforms.uTime.value = elapsedTime;

      const targetHover = hoverRef.current ?? 0;
      ctx.material.uniforms.uHover.value += (targetHover - ctx.material.uniforms.uHover.value) * 0.08;
    }

    if (ctx.renderer && ctx.scene && ctx.camera) {
      ctx.renderer.render(ctx.scene, ctx.camera);
    }
  };

  animationFrameId = requestAnimationFrame(animate);
  return () => cancelAnimationFrame(animationFrameId);
}

function disposeDistortionResources(container: HTMLElement, ctx: DistortionSceneContext) {
  if (container.contains(ctx.renderer.domElement)) {
    container.removeChild(ctx.renderer.domElement);
  }
  ctx.geometry.dispose();
  ctx.material.dispose();
  ctx.texture.dispose();
  ctx.renderer.dispose();
}

/**
 * 5. HOOK CYKLU ŻYCIA
 */
function useDistortionEffect(
  containerRef: React.RefObject<HTMLDivElement | null>,
  imageSrc: string,
  isHovered: boolean
) {
  const hoverRef = useRef<number>(0);

  useEffect(() => {
    hoverRef.current = isHovered ? 1 : 0;
  }, [isHovered]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const { scene, camera, renderer } = createOrthographicEnvironment(container);
    const texture = createDistortionTexture(imageSrc);
    const { mesh, geometry, material } = createDistortionMesh(texture);

    scene.add(mesh);
    container.appendChild(renderer.domElement);

    const context: DistortionSceneContext = {
      scene,
      camera,
      renderer,
      mesh,
      geometry,
      material,
      texture,
    };

    const removeResize = setupResizeHandler(container, renderer);
    const stopAnimation = startDistortionRenderLoop(context, hoverRef, prefersReducedMotion);

    return () => {
      stopAnimation();
      removeResize();
      disposeDistortionResources(container, context);
    };
  }, [imageSrc, containerRef]);
}

/**
 * 6. KOMPONENT PREZENTACYJNY
 */
export default function ImageDistortionMesh({ imageSrc, isHovered }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);

  useDistortionEffect(containerRef, imageSrc, isHovered);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      role="presentation"
      className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none"
    />
  );
}