"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function Torus() {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame((state) => {
    ref.current.rotation.x = state.clock.elapsedTime * 0.4;
    ref.current.rotation.y = state.clock.elapsedTime * 0.3;
  });
  return (
    <mesh ref={ref}>
      <torusKnotGeometry args={[0.8, 0.25, 128, 16]} />
      <meshStandardMaterial
        color="#7c3aed"
        emissive="#7c3aed"
        emissiveIntensity={0.3}
        metalness={0.9}
        roughness={0.1}
        wireframe
      />
    </mesh>
  );
}

function Icosahedron({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame((state) => {
    ref.current.rotation.x = state.clock.elapsedTime * 0.5;
    ref.current.rotation.z = state.clock.elapsedTime * 0.3;
  });
  return (
    <mesh ref={ref} position={position}>
      <icosahedronGeometry args={[0.5, 0]} />
      <meshStandardMaterial
        color="#00d4ff"
        emissive="#00d4ff"
        emissiveIntensity={0.4}
        metalness={0.8}
        roughness={0.2}
        transparent
        opacity={0.7}
      />
    </mesh>
  );
}

type FloatingGeometryVariant = "torus" | "icosahedron" | "dual";

interface FloatingGeometryProps {
  variant?: FloatingGeometryVariant;
  height?: string;
}

export default function FloatingGeometry({
  variant = "torus",
  height = "400px",
}: FloatingGeometryProps) {
  return (
    <div style={{ width: "100%", height }}>
      <Canvas
        camera={{ position: [0, 0, 4], fov: 60 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[3, 3, 3]} intensity={1} color="#00d4ff" />
        <pointLight position={[-3, -3, 2]} intensity={0.6} color="#ec4899" />
        {variant === "torus" && <Torus />}
        {variant === "icosahedron" && <Icosahedron position={[0, 0, 0]} />}
        {variant === "dual" && (
          <>
            <Torus />
            <Icosahedron position={[2.5, 1, -1]} />
            <Icosahedron position={[-2.5, -1, -1]} />
          </>
        )}
      </Canvas>
    </div>
  );
}
