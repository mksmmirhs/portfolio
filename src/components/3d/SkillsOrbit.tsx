"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { allSkills } from "@/lib/data/resume";

interface SkillNodeProps {
  skill: { name: string; color: string; icon: string };
  angle: number;
  radius: number;
  speed: number;
  yOffset: number;
}

function SkillNode({ skill, angle, radius, speed, yOffset }: SkillNodeProps) {
  const groupRef = useRef<THREE.Group>(null!);
  const meshRef = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const currentAngle = angle + t * speed;
    if (groupRef.current) {
      groupRef.current.position.x = Math.cos(currentAngle) * radius;
      groupRef.current.position.z = Math.sin(currentAngle) * radius;
      groupRef.current.position.y = yOffset + Math.sin(t * 0.5 + angle) * 0.3;
    }
    if (meshRef.current) {
      meshRef.current.rotation.y = t * 0.8;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh ref={meshRef}>
        <octahedronGeometry args={[0.18, 0]} />
        <meshStandardMaterial
          color={skill.color}
          emissive={skill.color}
          emissiveIntensity={0.6}
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>
      <Html distanceFactor={8} center style={{ pointerEvents: "none" }}>
        <div
          style={{
            color: "white",
            fontFamily: "Space Grotesk, sans-serif",
            fontWeight: 500,
            fontSize: "12px",
            whiteSpace: "nowrap",
            background: "rgba(6, 6, 16, 0.85)",
            padding: "2px 8px",
            borderRadius: "6px",
            border: `1px solid ${skill.color}40`,
            boxShadow: `0 0 10px ${skill.color}20`,
            backdropFilter: "blur(4px)",
          }}
        >
          <span style={{ marginRight: "4px" }}>{skill.icon}</span>
          {skill.name}
        </div>
      </Html>
    </group>
  );
}

function OrbitRing({
  radius,
  color,
  tilt = 0,
}: {
  radius: number;
  color: string;
  tilt?: number;
}) {
  return (
    <mesh rotation={[Math.PI / 2 + tilt, 0, 0]}>
      <torusGeometry args={[radius, 0.008, 8, 128]} />
      <meshBasicMaterial color={color} transparent opacity={0.2} />
    </mesh>
  );
}

function Scene() {
  const centerRef = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (centerRef.current) {
      centerRef.current.rotation.x = t * 0.2;
      centerRef.current.rotation.y = t * 0.3;
    }
  });

  const orbits = useMemo(() => {
    return allSkills.map((skill, i) => {
      const layer = Math.floor(i / 4);
      const radius = 1.8 + layer * 0.8;
      const speed = 0.15 - layer * 0.03;
      const angleOffset = (i % 4) * (Math.PI / 2);
      const yOffset = (i % 3 - 1) * 0.4;
      return { skill, radius, speed, angle: angleOffset, yOffset };
    });
  }, []);

  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={1} color="#00d4ff" />
      <pointLight position={[-5, -5, 5]} intensity={0.6} color="#7c3aed" />

      {/* Center sphere */}
      <mesh ref={centerRef}>
        <dodecahedronGeometry args={[0.6, 0]} />
        <meshStandardMaterial
          color="#7c3aed"
          emissive="#7c3aed"
          emissiveIntensity={0.5}
          metalness={0.9}
          roughness={0.1}
          wireframe
        />
      </mesh>

      {/* Orbit rings */}
      <OrbitRing radius={1.8} color="#00d4ff" tilt={0.1} />
      <OrbitRing radius={2.6} color="#7c3aed" tilt={-0.15} />
      <OrbitRing radius={3.4} color="#ec4899" tilt={0.2} />
      <OrbitRing radius={4.2} color="#f59e0b" tilt={-0.1} />

      {/* Skill nodes */}
      {orbits.map(({ skill, radius, speed, angle, yOffset }, i) => (
        <SkillNode
          key={i}
          skill={skill}
          radius={radius}
          speed={speed}
          angle={angle}
          yOffset={yOffset}
        />
      ))}
    </>
  );
}

export default function SkillsOrbit() {
  return (
    <div style={{ width: "100%", height: "550px" }}>
      <Canvas
        camera={{ position: [0, 3, 8], fov: 60 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
