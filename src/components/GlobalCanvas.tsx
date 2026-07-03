"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

// GLSL Simplex Noise 3D implementation for vertex shader displacement
const simplexNoiseGLSL = `
vec4 permute(vec4 x){return mod(((x*34.0)+1.0)*x, 289.0);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314 * r;}

float snoise(vec3 v){
  const vec2  C = vec2(1.0/6.0, 1.0/3.0) ;
  const vec4  D = vec4(0.0, 0.5, 1.0, 2.0);

  vec3 i  = floor(v + dot(v, C.yyy) );
  vec3 x0 =   v - i + dot(i, C.xxx) ;

  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min( g.xyz, l.zxy );
  vec3 i2 = max( g.xyz, l.zxy );

  vec3 x1 = x0 - i1 + 1.0 * C.xxx;
  vec3 x2 = x0 - i2 + 2.0 * C.xxx;
  vec3 x3 = x0 - D.yyy;

  i = mod(i, 289.0 );
  vec4 p = permute( permute( permute(
             i.z + vec4(0.0, i1.z, i2.z, 1.0 ) )
           + i.y + vec4(0.0, i1.y, i2.y, 1.0 ) )
           + i.x + vec4(0.0, i1.x, i2.x, 1.0 ) );

  float n_ = 0.142857142857;
  vec3  ns = n_ * D.wyz - D.xzx;

  vec4 j = p - 49.0 * floor(p * ns.z *ns.z);

  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_ );

  vec4 x = x_ *ns.x + ns.yyyy;
  vec4 y = y_ *ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);

  vec4 b0 = vec4( x.xy, y.xy );
  vec4 b1 = vec4( x.zw, y.zw );

  vec4 s0 = floor(b0)*2.0 + 1.0;
  vec4 s1 = floor(b1)*2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));

  vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy ;
  vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww ;

  vec3 p0 = vec3(a0.xy,h.x);
  vec3 p1 = vec3(a0.zw,h.y);
  vec3 p2 = vec3(a1.xy,h.z);
  vec3 p3 = vec3(a1.zw,h.w);

  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;

  vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m * m;
  return 42.0 * dot( m*m, vec4( dot(p0,x0), dot(p1,x1),
                                dot(p2,x2), dot(p3,x3) ) );
}
`;

const vertexShader = `
uniform float uTime;
uniform float uNoiseSpeed;
uniform float uNoiseStrength;
uniform float uScroll;

varying vec3 vNormal;
varying vec3 vPosition;
varying float vNoise;

${simplexNoiseGLSL}

void main() {
  vNormal = normal;
  
  // Distort vertices based on 3D noise
  vec3 noiseCoord = position * (0.8 + uScroll * 0.4) + vec3(0.0, 0.0, uTime * uNoiseSpeed);
  float noise = snoise(noiseCoord);
  vNoise = noise;
  
  // Calculate dynamic displacement
  float displacement = noise * uNoiseStrength * (1.0 + uScroll * 0.5);
  vec3 newPosition = position + normal * displacement;
  vPosition = newPosition;
  
  gl_Position = projectionMatrix * modelViewMatrix * vec4(newPosition, 1.0);
}
`;

const fragmentShader = `
uniform vec3 uColorPrimary;
uniform vec3 uColorSecondary;
uniform vec2 uCursor;
uniform float uScroll;

varying vec3 vNormal;
varying vec3 vPosition;
varying float vNoise;

void main() {
  vec3 normal = normalize(vNormal);
  vec3 viewDir = normalize(vec3(0.0, 0.0, 1.0));
  
  // Fresnel glow around outer edges
  float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 3.0);
  
  // Blend colors dynamically based on noise & scroll progress
  float mixFactor = (vNoise + 1.0) * 0.5;
  
  // Morph color from primarily violet (Hero) to cyan (Skills/Projects) to deep violet-blue (Contact)
  vec3 color1 = mix(uColorPrimary, uColorSecondary, uScroll);
  vec3 color2 = mix(uColorSecondary, vec3(0.1, 0.4, 1.0), uScroll);
  vec3 baseColor = mix(color1, color2, mixFactor + normal.x * 0.15 + uCursor.x * 0.1);
  
  // Highlight overlay
  vec3 glowColor = mix(baseColor, vec3(0.8, 0.95, 1.0), fresnel * (0.4 + uScroll * 0.3));
  
  // Set alpha based on fresnel and displacement
  float alpha = mix(0.1, 0.65, fresnel + (vNoise + 1.0) * 0.1);
  
  // Fade out slightly when scrolled deep into content to maximize readability
  alpha *= mix(1.0, 0.25, smoothstep(0.1, 0.7, uScroll));
  
  gl_FragColor = vec4(glowColor, alpha);
}
`;

export default function GlobalCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [shouldRender, setShouldRender] = useState(true);

  useEffect(() => {
    // 1. Accessibility check: reduced motion fallback
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      setShouldRender(false);
      return;
    }

    // 2. WebGL support check
    try {
      const canvasTest = document.createElement("canvas");
      const supportsWebGL = !!(
        window.WebGLRenderingContext &&
        (canvasTest.getContext("webgl") || canvasTest.getContext("experimental-webgl"))
      );
      if (!supportsWebGL) {
        setShouldRender(false);
        return;
      }
    } catch (e) {
      setShouldRender(false);
      return;
    }

    setShouldRender(true);

    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let width = window.innerWidth;
    let height = window.innerHeight;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 8;

    const renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Dynamic details based on mobile vs desktop
    const isMobile = width < 768;
    const coreSegments = isMobile ? 32 : 64;
    const particleCount = isMobile ? 300 : 1200;

    // 1. Core Manifold Mesh Geometry
    const geometry = new THREE.SphereGeometry(1.8, coreSegments, coreSegments);
    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uNoiseSpeed: { value: 0.35 },
        uNoiseStrength: { value: 0.28 },
        uScroll: { value: 0 },
        uCursor: { value: new THREE.Vector2(0, 0) },
        uColorPrimary: { value: new THREE.Color("#7c3aed") }, // Stellar Violet
        uColorSecondary: { value: new THREE.Color("#06b6d4") }, // Aurora Cyan
      },
    });
    const coreMesh = new THREE.Mesh(geometry, material);
    scene.add(coreMesh);

    // 2. Star/Particle Field Constellation
    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const speeds = new Float32Array(particleCount);

    const colorPrimary = new THREE.Color("#7c3aed");
    const colorSecondary = new THREE.Color("#06b6d4");

    for (let i = 0; i < particleCount; i++) {
      // Random coordinates in a spherical cloud around the center
      const r = 2.5 + Math.random() * 8.0;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2.0 * Math.random() - 1.0);

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);

      // Color interpolation
      const mixedColor = colorPrimary.clone().lerp(colorSecondary, Math.random());
      colors[i * 3] = mixedColor.r;
      colors[i * 3 + 1] = mixedColor.g;
      colors[i * 3 + 2] = mixedColor.b;

      speeds[i] = 0.1 + Math.random() * 0.4;
    }

    particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    // Glow dot texture using custom canvas fallback drawing to avoid asset load time
    const createCircleTexture = () => {
      const size = 32;
      const c = document.createElement("canvas");
      c.width = size;
      c.height = size;
      const ctx = c.getContext("2d");
      if (ctx) {
        const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
        grad.addColorStop(0, "rgba(255, 255, 255, 1)");
        grad.addColorStop(0.3, "rgba(255, 255, 255, 0.8)");
        grad.addColorStop(1, "rgba(255, 255, 255, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, size, size);
      }
      return new THREE.CanvasTexture(c);
    };

    const particleMaterial = new THREE.PointsMaterial({
      size: isMobile ? 0.08 : 0.14,
      map: createCircleTexture(),
      vertexColors: true,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const starField = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(starField);

    // Interactive pointer references
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const scroll = { current: 0, target: 0, maxScroll: 1 };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const handleScroll = () => {
      scroll.target = window.scrollY;
      scroll.maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("scroll", handleScroll, { passive: true });

    // Event-driven speed multiplier for projects dossier modal warp effect
    const particleSpeedMult = { current: 1.0, target: 1.0 };
    const handleDossierOpen = () => {
      particleSpeedMult.target = 4.5;
    };
    const handleDossierClose = () => {
      particleSpeedMult.target = 1.0;
    };
    window.addEventListener("projectsDossierOpen", handleDossierOpen);
    window.addEventListener("projectsDossierClose", handleDossierClose);

    // Handle initial scroll state
    handleScroll();

    const clock = new THREE.Clock();
    let animationFrameId: number;

    const animate = () => {
      const time = clock.getElapsedTime();

      // Damping transitions
      mouse.x += (mouse.targetX - mouse.x) * 0.06;
      mouse.y += (mouse.targetY - mouse.y) * 0.06;
      scroll.current += (scroll.target - scroll.current) * 0.08;

      // Lerp the event-driven speed multiplier
      particleSpeedMult.current += (particleSpeedMult.target - particleSpeedMult.current) * 0.08;

      const scrollPercent = Math.min(Math.max(scroll.current / scroll.maxScroll, 0), 1);

      // Pass variables to uniforms - speed up core noise time dynamically during hyper-focus
      material.uniforms.uTime.value = time * (0.5 + 0.5 * particleSpeedMult.current);
      material.uniforms.uScroll.value = scrollPercent;
      material.uniforms.uCursor.value.set(mouse.x, mouse.y);

      // 3. MORPH SPATIAL ENVIRONMENT ON SCROLL
      // Camera perspective adjustments with a smooth initial zoom-out entry transition (damped cosine spring overshoot)
      const entryZoom = Math.exp(-time * 1.8) * Math.cos(time * 6.0); // Spring bounce overshoot
      camera.position.z = 8 + scrollPercent * 2 - entryZoom * 4.5;
      
      // Rotate the core & particle field
      coreMesh.rotation.y = time * 0.08 + mouse.x * 0.2;
      coreMesh.rotation.x = time * 0.04 + mouse.y * 0.15;
      
      // Star field speed maps to speed multiplier
      starField.rotation.y = time * 0.02 * particleSpeedMult.current + scrollPercent * 0.8;
      starField.rotation.z = time * 0.01 * particleSpeedMult.current;

      // Displacement of Core mesh along coordinates
      // Scroll = 0 (Hero): Centered on screen, larger
      // Scroll > 0.1 (About): Slides to the right to make space for text
      // Scroll > 0.5 (Projects): Slides to the left
      // Scroll > 0.8 (Contact): Re-centers and moves forward slightly
      
      let targetX = 0;
      let targetY = 0;
      let targetZ = 0;
      let targetScale = 1.0;

      if (scrollPercent < 0.2) {
        // Hero: slightly off-center right on desktop, center on mobile
        targetX = isMobile ? 0 : 2.2;
        targetY = 0;
        targetZ = 0;
        targetScale = 1.0;
      } else if (scrollPercent >= 0.2 && scrollPercent < 0.5) {
        // About Section: slide right and push back
        targetX = isMobile ? 0 : 2.8;
        targetY = -0.5;
        targetZ = -1.5;
        targetScale = 0.85;
      } else if (scrollPercent >= 0.5 && scrollPercent < 0.85) {
        // Skills / Projects: slide to the left to let columns render
        targetX = isMobile ? 0 : -2.5;
        targetY = 0.2;
        targetZ = -1.0;
        targetScale = 0.9;
      } else {
        // Contact: center, pull closer for sign-off
        targetX = 0;
        targetY = -0.3;
        targetZ = 0.5;
        targetScale = 1.15;
      }

      // Smooth interpolation of mesh positions
      coreMesh.position.x += (targetX - coreMesh.position.x) * 0.08;
      coreMesh.position.y += (targetY - coreMesh.position.y) * 0.08;
      coreMesh.position.z += (targetZ - coreMesh.position.z) * 0.08;

      const currentScale = coreMesh.scale.x;
      const nextScale = currentScale + (targetScale - currentScale) * 0.08;
      coreMesh.scale.set(nextScale, nextScale, nextScale);

      // Swell core slightly based on mouse drag or scroll movements
      const scrollSpeed = Math.abs(scroll.target - scroll.current);
      material.uniforms.uNoiseStrength.value = 0.28 + Math.min(scrollSpeed * 0.0005, 0.15);

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("projectsDossierOpen", handleDossierOpen);
      window.removeEventListener("projectsDossierClose", handleDossierClose);

      geometry.dispose();
      material.dispose();
      particleGeometry.dispose();
      particleMaterial.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 -z-20 h-screen w-screen pointer-events-none select-none overflow-hidden bg-background"
    >
      {shouldRender ? (
        <canvas ref={canvasRef} className="block h-full w-full opacity-60" />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-tr from-[#02040a] via-[#0b031c] to-[#010912]" />
      )}
    </div>
  );
}
