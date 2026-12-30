import React, { useEffect, useMemo, useRef, useState } from "react";
import { BufferGeometry, Float32BufferAttribute } from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { profile } from "../constants";
import { useTheme } from "../context/ThemeContext";
import ErrorBoundary from "./ErrorBoundary";

const ParticlePortrait = ({ isLight }) => {
  const pointsRef = useRef();
  const groupRef = useRef();
  const [geometry, setGeometry] = useState(null);

  useEffect(() => {
    let active = true;
    const image = new Image();
    image.crossOrigin = "anonymous";
    image.onload = () => {
      if (!active) return;
      const canvas = document.createElement("canvas");
      const width = 360;
      const height = 460;
      canvas.width = width;
      canvas.height = height;
      const context = canvas.getContext("2d", { willReadFrequently: true });
      if (!context) return;
      context.drawImage(image, 0, 0, width, height);
      let pixels;
      try {
        pixels = context.getImageData(0, 0, width, height).data;
      } catch {
        return;
      }

      const positions = [];
      const colors = [];
      const stride = 3;
      for (let y = 0; y < height; y += stride) {
        for (let x = 0; x < width; x += stride) {
          const offset = (y * width + x) * 4;
          const alpha = pixels[offset + 3] / 255;
          if (alpha < 0.2) continue;
          const luminance = (pixels[offset] + pixels[offset + 1] + pixels[offset + 2]) / 765;
          const depth = (luminance - 0.5) * 0.18 + Math.sin(x * 0.045 + y * 0.025) * 0.035;
          positions.push(
            (x / width - 0.5) * 3.35,
            (0.5 - y / height) * 4.25,
            depth
          );
          const warmth = x / width;
          colors.push(
            0.36 + warmth * 0.32,
            0.55 + (1 - warmth) * 0.18,
            0.95 + warmth * 0.04
          );
        }
      }

      const nextGeometry = new BufferGeometry();
      nextGeometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
      nextGeometry.setAttribute("color", new Float32BufferAttribute(colors, 3));
      if (active) setGeometry(nextGeometry);
      else nextGeometry.dispose();
    };
    image.src = profile.portrait;
    return () => { active = false; };
  }, []);

  useEffect(() => () => geometry?.dispose(), [geometry]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.04);
    if (groupRef.current) {
      const targetY = state.pointer.x * 0.22;
      const targetX = -state.pointer.y * 0.12;
      groupRef.current.rotation.y += (targetY - groupRef.current.rotation.y) * 0.035;
      groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * 0.035;
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.55) * 0.045;
    }
    if (pointsRef.current) pointsRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.22) * 0.012;
  });

  return (
    <group ref={groupRef} position={[0.15, 0, 0]}>
      {geometry && (
        <points ref={pointsRef} geometry={geometry}>
          <pointsMaterial
            size={0.018}
            vertexColors
            transparent
            opacity={isLight ? 0.82 : 0.96}
            depthWrite={false}
            sizeAttenuation
          />
        </points>
      )}
      <mesh rotation={[Math.PI / 2.2, 0.1, 0]} position={[0, -0.08, -0.5]}>
        <torusGeometry args={[2.15, 0.006, 8, 160]} />
        <meshBasicMaterial color={isLight ? "#6d28d9" : "#8b7cff"} transparent opacity={0.38} />
      </mesh>
      <mesh rotation={[1.15, -0.3, 0.35]} position={[0, -0.08, -0.62]}>
        <torusGeometry args={[2.35, 0.004, 8, 160]} />
        <meshBasicMaterial color={isLight ? "#0891b2" : "#22d3ee"} transparent opacity={0.28} />
      </mesh>
    </group>
  );
};

const AmbientParticles = ({ isLight }) => {
  const ref = useRef();
  const positions = useMemo(() => {
    const values = new Float32Array(420 * 3);
    for (let i = 0; i < 420; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 2.4 + Math.random() * 2.8;
      values[i * 3] = Math.cos(angle) * radius;
      values[i * 3 + 1] = (Math.random() - 0.5) * 5.5;
      values[i * 3 + 2] = (Math.random() - 0.5) * 1.8;
    }
    return values;
  }, []);
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += Math.min(delta, 0.04) * 0.018;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={positions.length / 3} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial color={isLight ? "#6d28d9" : "#a99bff"} size={0.012} transparent opacity={0.58} sizeAttenuation />
    </points>
  );
};

const HeroScene = () => {
  const { theme } = useTheme();
  const isLight = theme === "light";
  return (
    <ErrorBoundary fallback={null}>
      <div className="pointer-events-none absolute inset-y-0 right-0 z-[1] w-full lg:w-[64%] opacity-90" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_68%_48%,rgba(124,92,252,0.16),transparent_58%)]" />
        <Canvas
          camera={{ position: [0, 0, 7.4], fov: 39 }}
          dpr={[1, 1.5]}
          gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
        >
          <ParticlePortrait isLight={isLight} />
          <AmbientParticles isLight={isLight} />
        </Canvas>
        <div className="absolute bottom-[18%] right-[8%] hidden xl:block font-mono text-[10px] tracking-[0.28em] text-ink-muted/70">
          INTERACTIVE / PARTICLE STUDY — 001
        </div>
      </div>
    </ErrorBoundary>
  );
};

export default HeroScene;
