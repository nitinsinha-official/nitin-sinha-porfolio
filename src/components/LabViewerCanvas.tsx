"use client";

import React, { Suspense, useEffect, useMemo, useRef, useState, type ComponentRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  OrbitControls,
  ContactShadows,
  Environment,
  Lightformer,
  useGLTF,
} from "@react-three/drei";
import * as THREE from "three";
import { withBase, type LabModel } from "@/data/portfolioData";

const FLOOR_Y = -0.52;

// Preload Hoonicorn .glb so it opens instantaneously in both inline and fullscreen views
useGLTF.preload(withBase("/models/hoonicorn/Hoonicorn_Ken_Block.glb"));

/**
 * Custom .glb Loader:
 * Auto-centers X/Z, normalizes scale, and places the lowest point (tires)
 * flush on FLOOR_Y so the vehicle sits planted on the studio turntable.
 */
function GlbModel({
  path,
  wireframe,
  autoRotate,
}: {
  path: string;
  wireframe: boolean;
  autoRotate: boolean;
}) {
  const { scene } = useGLTF(path);
  const groupRef = useRef<THREE.Group>(null);

  const normalizedScene = useMemo(() => {
    const clone = scene.clone(true);
    const box = new THREE.Box3().setFromObject(clone);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    const targetScale = 2.65 / maxDim;

    clone.scale.setScalar(targetScale);
    clone.position.set(
      -center.x * targetScale,
      -box.min.y * targetScale + FLOOR_Y,
      -center.z * targetScale
    );
    return clone;
  }, [scene]);

  useEffect(() => {
    normalizedScene.traverse((obj) => {
      if ("isMesh" in obj && obj.isMesh) {
        const mesh = obj as THREE.Mesh;
        if (Array.isArray(mesh.material)) {
          mesh.material.forEach((m) => {
            if ("wireframe" in m) m.wireframe = wireframe;
          });
        } else if (mesh.material && "wireframe" in mesh.material) {
          mesh.material.wireframe = wireframe;
        }
      }
    });
  }, [normalizedScene, wireframe]);

  useFrame((_, delta) => {
    if (autoRotate && groupRef.current) {
      groupRef.current.rotation.y += delta * 0.22;
    }
  });

  return (
    <group ref={groupRef}>
      <primitive object={normalizedScene} />
    </group>
  );
}

/**
 * Procedural Sports Car Chassis Fallback
 */
function ProceduralSportsCar({
  wireframe,
  autoRotate,
}: {
  wireframe: boolean;
  autoRotate: boolean;
}) {
  const group = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (autoRotate && group.current) {
      group.current.rotation.y += delta * 0.22;
    }
  });

  const wheelPositions: [number, number, number][] = [
    [-0.88, -0.22, 0.62],
    [0.88, -0.22, 0.62],
    [-0.88, -0.22, -0.62],
    [0.88, -0.22, -0.62],
  ];

  return (
    <group ref={group} position={[0, FLOOR_Y + 0.5, 0]}>
      <mesh position={[0, 0, 0]} castShadow>
        <boxGeometry args={[2.5, 0.36, 1.12]} />
        <meshStandardMaterial
          color="#D94E28"
          roughness={0.28}
          metalness={0.65}
          wireframe={wireframe}
        />
      </mesh>
      <mesh position={[-0.12, 0.32, 0]} castShadow>
        <boxGeometry args={[1.28, 0.34, 0.92]} />
        <meshStandardMaterial
          color="#1C1B19"
          roughness={0.18}
          metalness={0.85}
          wireframe={wireframe}
        />
      </mesh>
      <mesh position={[1.26, -0.14, 0]}>
        <boxGeometry args={[0.16, 0.08, 1.16]} />
        <meshStandardMaterial color="#F5F2EB" roughness={0.4} wireframe={wireframe} />
      </mesh>
      <mesh position={[-1.16, 0.34, 0]}>
        <boxGeometry args={[0.24, 0.06, 1.14]} />
        <meshStandardMaterial color="#F5F2EB" roughness={0.4} wireframe={wireframe} />
      </mesh>
      {wheelPositions.map((pos, idx) => (
        <mesh key={idx} position={pos} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.28, 0.28, 0.2, 24]} />
          <meshStandardMaterial
            color="#23211E"
            roughness={0.6}
            metalness={0.3}
            wireframe={wireframe}
          />
        </mesh>
      ))}
    </group>
  );
}

/**
 * Procedural Mechanical Gyro-Core Fallback
 */
function ProceduralMechCore({
  wireframe,
  autoRotate,
}: {
  wireframe: boolean;
  autoRotate: boolean;
}) {
  const group = useRef<THREE.Group>(null);
  const outer = useRef<THREE.Mesh>(null);
  const inner = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (autoRotate && group.current) {
      group.current.rotation.y += delta * 0.22;
    }
    if (outer.current) {
      outer.current.rotation.y += delta * 0.35;
      outer.current.rotation.x += delta * 0.18;
    }
    if (inner.current) {
      inner.current.rotation.z -= delta * 0.5;
    }
  });

  return (
    <group ref={group} position={[0, 0.48, 0]}>
      <mesh ref={outer}>
        <torusGeometry args={[0.92, 0.1, 20, 48]} />
        <meshStandardMaterial
          color="#F5F2EB"
          roughness={0.25}
          metalness={0.8}
          wireframe={wireframe}
        />
      </mesh>
      <mesh ref={inner}>
        <torusGeometry args={[0.62, 0.09, 20, 42]} />
        <meshStandardMaterial
          color="#D94E28"
          roughness={0.3}
          metalness={0.7}
          wireframe={wireframe}
        />
      </mesh>
      <mesh>
        <octahedronGeometry args={[0.32, 0]} />
        <meshStandardMaterial
          color="#2E4A3E"
          roughness={0.35}
          metalness={0.6}
          wireframe={wireframe}
        />
      </mesh>
    </group>
  );
}

/**
 * Procedural Voxel Game Prop Fallback
 */
function ProceduralCyberCube({
  wireframe,
  autoRotate,
}: {
  wireframe: boolean;
  autoRotate: boolean;
}) {
  const group = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (autoRotate && group.current) {
      group.current.rotation.y += delta * 0.25;
    }
  });

  return (
    <group ref={group} position={[0, FLOOR_Y + 0.53, 0]}>
      <mesh>
        <boxGeometry args={[1.05, 1.05, 1.05]} />
        <meshStandardMaterial
          color="#23211E"
          roughness={0.4}
          metalness={0.6}
          wireframe={wireframe}
        />
      </mesh>
      <mesh>
        <boxGeometry args={[1.15, 0.25, 1.15]} />
        <meshStandardMaterial
          color="#D94E28"
          roughness={0.3}
          metalness={0.4}
          wireframe={wireframe}
        />
      </mesh>
      <mesh position={[0, 0.68, 0]}>
        <cylinderGeometry args={[0.25, 0.32, 0.25, 8]} />
        <meshStandardMaterial
          color="#F5F2EB"
          roughness={0.3}
          metalness={0.7}
          wireframe={wireframe}
        />
      </mesh>
    </group>
  );
}

/**
 * Ultra-thin Terracotta Studio Target Ring (Bounded cleanly inside viewport)
 */
function StudioFloorRing() {
  return (
    <group position={[0, FLOOR_Y, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.58, 1.605, 80]} />
        <meshBasicMaterial color="#D94E28" transparent opacity={0.35} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.18, 1.192, 80]} />
        <meshBasicMaterial color="#1C1B19" transparent opacity={0.14} />
      </mesh>
    </group>
  );
}

/**
 * Resets camera position and OrbitControls target back to the default inline framing
 * whenever fullscreen Zoom is closed (`allowScrollZoom` -> false).
 */
function CameraResetOnExit({
  allowScrollZoom,
  controlsRef,
}: {
  allowScrollZoom: boolean;
  controlsRef: React.RefObject<ComponentRef<typeof OrbitControls> | null>;
}) {
  const { camera } = useThree();
  const wasFullscreen = useRef(false);

  useEffect(() => {
    if (allowScrollZoom) {
      wasFullscreen.current = true;
      return;
    }
    if (wasFullscreen.current) {
      wasFullscreen.current = false;
      camera.position.set(3.05, 1.12, 3.25);
      if (controlsRef.current) {
        controlsRef.current.target.set(0, -0.1, 0);
        controlsRef.current.update();
      }
    }
  }, [allowScrollZoom, camera, controlsRef]);

  return null;
}

export function LabViewerCanvas({
  model,
  wireframe,
  autoRotate,
  allowScrollZoom = false,
}: {
  model: LabModel;
  wireframe: boolean;
  autoRotate: boolean;
  allowScrollZoom?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<ComponentRef<typeof OrbitControls>>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "150px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="h-full w-full">
      <Canvas
        frameloop={inView || allowScrollZoom ? "always" : "demand"}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
        camera={{ position: [3.05, 1.12, 3.25], fov: 34 }}
        dpr={[1, 1.25]}
        className="h-full w-full"
      >
      {/* Crisp Studio Lighting for Light Cream Paper Backdrop */}
      <ambientLight intensity={wireframe ? 1.15 : 0.6} />
      <directionalLight
        position={[4, 6, 4]}
        intensity={2.1}
        color="#F5F2EB"
        castShadow
      />
      <spotLight
        position={[-4, 2.8, -3]}
        intensity={2.0}
        angle={0.55}
        penumbra={1}
        color="#D94E28"
      />
      <pointLight position={[-3, 1.4, 3.5]} intensity={1.0} color="#FFFFFF" />

      <Suspense fallback={null}>
        {!wireframe && (
          <Environment resolution={128} frames={1}>
            <Lightformer
              intensity={2.2}
              position={[0, 5, 2]}
              rotation={[Math.PI / 2, 0, 0]}
              scale={[8, 4, 1]}
              color="#F5F2EB"
            />
            <Lightformer
              intensity={1.4}
              position={[-5, 2, -2]}
              rotation={[0, Math.PI / 2, 0]}
              scale={[6, 3, 1]}
              color="#F5F2EB"
            />
            <Lightformer
              intensity={1.4}
              position={[5, 2, 2]}
              rotation={[0, -Math.PI / 2, 0]}
              scale={[6, 3, 1]}
              color="#FFFFFF"
            />
          </Environment>
        )}
        {model.glbPath ? (
          <GlbModel
            path={model.glbPath}
            wireframe={wireframe}
            autoRotate={autoRotate}
          />
        ) : model.type === "sports-car" ? (
          <ProceduralSportsCar wireframe={wireframe} autoRotate={autoRotate} />
        ) : model.type === "mech-core" ? (
          <ProceduralMechCore wireframe={wireframe} autoRotate={autoRotate} />
        ) : (
          <ProceduralCyberCube wireframe={wireframe} autoRotate={autoRotate} />
        )}

        <StudioFloorRing />

        <ContactShadows
          position={[0, FLOOR_Y + 0.004, 0]}
          opacity={0.45}
          scale={6.8}
          blur={2}
          far={3}
          frames={1}
          color="#1C1B19"
        />
      </Suspense>

      <CameraResetOnExit
        allowScrollZoom={allowScrollZoom}
        controlsRef={controlsRef}
      />

      <OrbitControls
        ref={controlsRef}
        target={[0, -0.1, 0]}
        enablePan={false}
        enableZoom={allowScrollZoom}
        minDistance={1.8}
        maxDistance={6.5}
        minPolarAngle={allowScrollZoom ? 0.25 : 0.55}
        maxPolarAngle={Math.PI / 2 - 0.08}
        autoRotate={false}
      />
      </Canvas>
    </div>
  );
}
