import React, { useMemo, useRef } from "react";
import { BufferGeometry, Float32BufferAttribute } from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { useTheme } from "../context/ThemeContext";
import ErrorBoundary from "./ErrorBoundary";

const AmbientParticles = ({ isLight }) => {
  const pointsRef = useRef();

  const { geometry, basePositions, phases, speeds } = useMemo(() => {
    const count = 640;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const phasesArray = new Float32Array(count);
    const speedsArray = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 10;
      positions[i3 + 1] = (Math.random() - 0.5) * 7;
      positions[i3 + 2] = (Math.random() - 0.5) * 2.4;

      // Keep the background strictly in a luminous cyan / violet palette.
      // No image-derived particles or grey particle cloud are rendered.
      const violet = Math.random() > 0.5;
      colors[i3] = violet ? 0.58 : 0.12;
      colors[i3 + 1] = violet ? 0.42 : 0.82;
      colors[i3 + 2] = 1;

      phasesArray[i] = Math.random() * Math.PI * 2;
      speedsArray[i] = 0.35 + Math.random() * 0.7;
    }

    const nextGeometry = new BufferGeometry();
    nextGeometry.setAttribute("position", new Float32BufferAttribute(positions.slice(), 3));
    nextGeometry.setAttribute("color", new Float32BufferAttribute(colors, 3));

    return {
      geometry: nextGeometry,
      basePositions: positions,
      phases: phasesArray,
      speeds: speedsArray,
    };
  }, []);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;

    const position = geometry.attributes.position;
    const elapsed = state.clock.elapsedTime;

    for (let i = 0; i < phases.length; i++) {
      const i3 = i * 3;
      const drift = elapsed * speeds[i] + phases[i];
      position.array[i3] = basePositions[i3] + Math.sin(drift * 0.42) * 0.14;
      position.array[i3 + 1] = basePositions[i3 + 1] + Math.sin(drift) * 0.22;
    }
    position.needsUpdate = true;

    pointsRef.current.rotation.y += Math.min(delta, 0.04) * 0.012;
    pointsRef.current.rotation.z = Math.sin(elapsed * 0.12) * 0.012;
    pointsRef.current.material.opacity =
      (isLight ? 0.3 : 0.58) + Math.sin(elapsed * 1.1) * 0.08;
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        vertexColors
        size={isLight ? 0.014 : 0.02}
        transparent
        opacity={isLight ? 0.3 : 0.58}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
};

const OrbitLines = ({ isLight }) => (
  <group>
    <mesh rotation={[Math.PI / 2.2, 0.1, 0]} position={[0.2, -0.08, -0.7]}>
      <torusGeometry args={[2.55, 0.004, 8, 180]} />
      <meshBasicMaterial
        color={isLight ? "#0891b2" : "#22d3ee"}
        transparent
        opacity={0.2}
      />
    </mesh>
    <mesh rotation={[1.15, -0.3, 0.35]} position={[0.2, -0.08, -0.85]}>
      <torusGeometry args={[2.85, 0.003, 8, 180]} />
      <meshBasicMaterial
        color={isLight ? "#7c3aed" : "#8b7cff"}
        transparent
        opacity={0.16}
      />
    </mesh>
  </group>
);

const HeroScene = () => {
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <ErrorBoundary fallback={null}>
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-[1] w-full lg:w-[64%]"
        aria-hidden="true"
      >
        <Canvas
          camera={{ position: [0, 0, 7.4], fov: 39 }}
          dpr={[1, 1.5]}
          gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
        >
          <AmbientParticles isLight={isLight} />
          <OrbitLines isLight={isLight} />
        </Canvas>
        <div className="absolute bottom-[18%] right-[8%] hidden xl:block font-mono text-[10px] tracking-[0.28em] text-ink-muted/70">
          INTERACTIVE / PARTICLE STUDY — 001
        </div>
      </div>
    </ErrorBoundary>
  );
};

export default HeroScene;
