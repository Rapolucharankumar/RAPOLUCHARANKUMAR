"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

// GLSL Simplex Noise 3D implementation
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
uniform float uScrollOffset;

varying vec3 vNormal;
varying vec3 vPosition;
varying float vNoise;

${simplexNoiseGLSL}

void main() {
  vNormal = normal;
  
  // Noise coordinates offset by time + page scroll
  vec3 noiseCoord = position * 0.7 + vec3(0.0, 0.0, uTime * uNoiseSpeed + uScrollOffset * 0.003);
  float noise = snoise(noiseCoord);
  vNoise = noise;
  
  // Calculate vertex displacement along its normal
  float displacement = noise * uNoiseStrength;
  vec3 newPosition = position + normal * displacement;
  vPosition = newPosition;
  
  gl_Position = projectionMatrix * modelViewMatrix * vec4(newPosition, 1.0);
}
`;

const fragmentShader = `
uniform vec3 uColor1;
uniform vec3 uColor2;
uniform vec2 uCursorPosition;

varying vec3 vNormal;
varying vec3 vPosition;
varying float vNoise;

void main() {
  vec3 normal = normalize(vNormal);
  vec3 viewDir = normalize(vec3(0.0, 0.0, 1.0));
  
  // Fresnel glow around outer edges
  float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 3.0);
  
  // Base color interpolation based on surface displacement
  float mixFactor = (vNoise + 1.0) * 0.5;
  vec3 baseColor = mix(uColor1, uColor2, mixFactor + normal.x * 0.15 + uCursorPosition.x * 0.05);
  
  // Highlight overlay
  vec3 glowColor = mix(baseColor, vec3(0.8, 0.9, 1.0), fresnel * 0.6);
  
  // Dynamic alpha mask
  float alpha = mix(0.15, 0.75, fresnel + (vNoise + 1.0) * 0.15);
  
  gl_FragColor = vec4(glowColor, alpha);
}
`;

export default function NeuralCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [shouldRender, setShouldRender] = useState(true);

  // Interactive interaction states
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const scrollRef = useRef({ current: 0, target: 0 });

  useEffect(() => {
    // 1. Accessibility check: reduced motion fallback
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      setShouldRender(false);
      return;
    }

    // 2. WebGL support check
    try {
      const canvas = document.createElement("canvas");
      const supportsWebGL = !!(
        window.WebGLRenderingContext &&
        (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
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

    let width = container.clientWidth;
    let height = container.clientHeight;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 7.5;

    const renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Distorted manifold sphere mesh
    // Segment density kept in performance balance (48 x 48 gives smooth vertex displacement at low vertex overhead)
    const geometry = new THREE.SphereGeometry(2, 48, 48);

    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uNoiseSpeed: { value: 0.4 },
        uNoiseStrength: { value: 0.35 },
        uScrollOffset: { value: 0 },
        uCursorPosition: { value: new THREE.Vector2(0, 0) },
        uColor1: { value: new THREE.Color("#8b5cf6") }, // Violet
        uColor2: { value: new THREE.Color("#06b6d4") }, // Cyan
      },
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    // Event Bindings
    const handleMouseMove = (e: MouseEvent) => {
      // Map mouse to [-1, 1] range
      mouseRef.current.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const handleScroll = () => {
      scrollRef.current.target = window.scrollY;
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("scroll", handleScroll, { passive: true });

    // Clock
    const clock = new THREE.Clock();
    let animationFrameId: number;

    const animate = () => {
      const time = clock.getElapsedTime();

      // Smooth damping (lerp) for cursor response
      const mouse = mouseRef.current;
      mouse.x += (mouse.targetX - mouse.x) * 0.08;
      mouse.y += (mouse.targetY - mouse.y) * 0.08;

      // Smooth damping (lerp) for scroll response
      const scroll = scrollRef.current;
      scroll.current += (scroll.target - scroll.current) * 0.1;

      // Pass variables to uniforms
      material.uniforms.uTime.value = time;
      material.uniforms.uScrollOffset.value = scroll.current;
      material.uniforms.uCursorPosition.value.set(mouse.x, mouse.y);

      // Rotate geometry dynamically based on pointer positions and scroll depth
      mesh.rotation.y = time * 0.05 + mouse.x * 0.5;
      mesh.rotation.x = time * 0.03 + mouse.y * 0.3;

      // Reactively swell/distort slightly based on scroll speed
      const scrollDelta = Math.abs(scroll.target - scroll.current);
      material.uniforms.uNoiseStrength.value = 0.35 + Math.min(scrollDelta * 0.001, 0.25);

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      if (!containerRef.current) return;
      width = containerRef.current.clientWidth;
      height = containerRef.current.clientHeight;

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

      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 z-0 h-full w-full pointer-events-none select-none overflow-hidden"
    >
      {shouldRender ? (
        <canvas ref={canvasRef} className="block h-full w-full opacity-55 transition-opacity duration-1000" />
      ) : (
        <div className="absolute inset-0 bg-radial-gradient opacity-80" />
      )}
    </div>
  );
}
