import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useTheme } from "../context/ThemeContext";
import ErrorBoundary from "./ErrorBoundary";

// Subtle 3D geometric lattice representing Design · Develop · Deploy
const DimensionLattice = ({ isLight }) => {
  const outerRef = useRef();
  const innerRef = useRef();
  const ringRef = useRef();

  const wireColor = isLight ? "#5B21B6" : "#7C5CFC";
  const innerColor = isLight ? "#0E7490" : "#22D3EE";

  const particlePositions = useMemo(() => {
    const count = 90;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2.4 + Math.random() * 2.1;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const { x, y } = state.pointer;

    if (outerRef.current) {
      outerRef.current.rotation.y += dt * 0.09;
      outerRef.current.rotation.x += (y * 0.25 - outerRef.current.rotation.x) * 0.02;
      outerRef.current.rotation.z += (x * -0.18 - outerRef.current.rotation.z) * 0.02;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= dt * 0.14;
      innerRef.current.rotation.x += dt * 0.06;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += dt * 0.06;
    }
  });

  return (
    <group position={[0.4, 0, 0]}>
      <mesh ref={outerRef}>
        <icosahedronGeometry args={[1.95, 1]} />
        <meshBasicMaterial
          color={wireColor}
          wireframe
          transparent
          opacity={isLight ? 0.16 : 0.2}
        />
      </mesh>

      <mesh ref={innerRef}>
        <octahedronGeometry args={[1.05, 0]} />
        <meshBasicMaterial
          color={innerColor}
          wireframe
          transparent
          opacity={isLight ? 0.2 : 0.28}
        />
      </mesh>

      <mesh ref={ringRef} rotation={[Math.PI / 2.4, 0.2, 0]}>
        <torusGeometry args={[2.55, 0.008, 12, 96]} />
        <meshBasicMaterial
          color={innerColor}
          transparent
          opacity={isLight ? 0.18 : 0.24}
        />
      </mesh>

      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particlePositions.length / 3}
            array={particlePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.032}
          color={innerColor}
          transparent
          opacity={isLight ? 0.35 : 0.55}
          sizeAttenuation
        />
      </points>
    </group>
  );
};

const HeroScene = () => {
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <ErrorBoundary fallback={null}>
      <div
        className="pointer-events-none absolute inset-0 opacity-85"
        aria-hidden="true"
      >
        <Canvas
          camera={{ position: [0, 0, 6.2], fov: 42 }}
          dpr={[1, 1.5]}
          gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
        >
          <DimensionLattice isLight={isLight} />
        </Canvas>
      </div>
    </ErrorBoundary>
  );
};

export default HeroScene;
