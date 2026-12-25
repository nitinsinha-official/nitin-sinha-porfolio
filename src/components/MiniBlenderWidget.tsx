"use client";

import React, { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import type * as THREE from "three";

function StudioCeramicMesh({ hovered }: { hovered: boolean }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * (hovered ? 1.35 : 0.55);
    groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.9) * 0.18;
  });

  return (
    <group ref={groupRef} position={[0, 0.12, 0]}>
      {/* Sculpted metallic-ceramic outer knot */}
      <mesh castShadow>
        <torusKnotGeometry args={[0.62, 0.19, 128, 24]} />
        <meshPhysicalMaterial
          color="#D94E28"
          roughness={0.18}
          metalness={0.35}
          clearcoat={0.9}
          clearcoatRoughness={0.12}
          wireframe={hovered}
        />
      </mesh>
      {/* Brushed obsidian inner core */}
      <mesh>
        <icosahedronGeometry args={[0.34, 1]} />
        <meshStandardMaterial
          color="#ECE7DC"
          roughness={0.22}
          metalness={0.85}
          wireframe={hovered}
        />
      </mesh>
    </group>
  );
}

export function MiniBlenderWidget() {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative h-36 w-full overflow-hidden rounded-xl border border-[#35322D] bg-[#161513] cursor-pointer shadow-inner"
    >
      <Canvas camera={{ position: [0, 0.85, 2.75], fov: 38 }} dpr={[1, 2]}>
        <color attach="background" args={["#161513"]} />
        <ambientLight intensity={0.4} />
        {/* Warm key + crisp studio rim */}
        <directionalLight position={[3, 5, 3]} intensity={2.2} color="#F5F2EB" />
        <pointLight position={[-3, 1.5, -2]} intensity={1.8} color="#D94E28" />
        <spotLight position={[0, 4, -3]} intensity={1.4} angle={0.5} penumbra={1} color="#9BB8A8" />

        <Environment preset="studio" />
        <StudioCeramicMesh hovered={hovered} />

        {/* Subtle matte studio grid floor */}
        <gridHelper
          args={[6, 14, "#35322D", "#23211E"]}
          position={[0, -0.82, 0]}
        />
      </Canvas>

      {/* Studio HUD corner markers */}
      <div className="pointer-events-none absolute top-2 left-2.5 flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-widest text-[#F5F2EB]/60">
        <span className="h-1.5 w-1.5 rounded-full bg-[#D94E28]" />
        <span>STUDIO_CAM</span>
      </div>
      <span className="pointer-events-none absolute bottom-2 right-2.5 rounded-full bg-[#23211E]/90 border border-[#35322D] px-2 py-0.5 font-mono text-[9px] uppercase tracking-widest text-[#F5F2EB]/80">
        {hovered ? "WIREFRAME" : "PBR · GLTF"}
      </span>
    </div>
  );
}
