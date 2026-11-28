"use client";

import React, { useRef, useState, useEffect, useMemo, Suspense } from "react";
import * as THREE from "three";
import { Canvas, extend, useFrame, useThree } from "@react-three/fiber";
import { useTexture, Environment } from "@react-three/drei";
import {
  Physics,
  RigidBody,
  useSphericalJoint,
  BallCollider,
  CuboidCollider,
} from "@react-three/rapier";
import { MeshLineGeometry, MeshLineMaterial } from "meshline";
import Image from "next/image";

// Extend meshline components for R3F
extend({ MeshLineGeometry, MeshLineMaterial });

/**
 * 3D Physics Card on a Flexible Lanyard Rope
 */
function CardBand() {
  const lineRef = useRef(null);
  const fixed = useRef(null);
  const j1 = useRef(null);
  const j2 = useRef(null);
  const j3 = useRef(null);
  const card = useRef(null);

  const [dragged, setDragged] = useState(false);
  const [hovered, setHovered] = useState(false);

  const { width, height } = useThree((state) => state.size);

  // Load textures for front and back
  const frontTexture = useTexture("/card-front.png");
  const backTexture = useTexture("/card-back.png");

  useEffect(() => {
    if (backTexture) {
      // Flip back texture horizontally so it reads correctly when rotated 180deg
      backTexture.center.set(0.5, 0.5);
      backTexture.repeat.set(-1, 1);
      backTexture.needsUpdate = true;
    }
  }, [backTexture]);

  // Card geometry: width 1.7, height 2.68 (aspect ratio 1 : 1.575), depth 0.04
  const cardGeometry = useMemo(() => new THREE.BoxGeometry(1.7, 2.68, 0.04), []);

  // Multi-material setup for 6 faces:
  // 0: right, 1: left, 2: top, 3: bottom, 4: front (+Z), 5: back (-Z)
  const cardMaterials = useMemo(() => {
    const edgeMat = new THREE.MeshStandardMaterial({
      color: 0x0a1432,
      roughness: 0.3,
      metalness: 0.8,
    });
    const frontMat = new THREE.MeshStandardMaterial({
      map: frontTexture,
      roughness: 0.25,
      metalness: 0.1,
    });
    const backMat = new THREE.MeshStandardMaterial({
      map: backTexture,
      roughness: 0.25,
      metalness: 0.1,
    });
    return [edgeMat, edgeMat, edgeMat, edgeMat, frontMat, backMat];
  }, [frontTexture, backTexture]);

  // Spherical joints connecting fixed anchor -> j1 -> j2 -> j3 -> card
  useSphericalJoint(fixed, j1, [
    [0, 0, 0],
    [0, 0.45, 0],
  ]);
  useSphericalJoint(j1, j2, [
    [0, -0.45, 0],
    [0, 0.45, 0],
  ]);
  useSphericalJoint(j2, j3, [
    [0, -0.45, 0],
    [0, 0.45, 0],
  ]);
  useSphericalJoint(j3, card, [
    [0, -0.45, 0],
    [0, 1.45, 0],
  ]);

  // Curve connecting all segment points for the lanyard mesh
  const [curve] = useState(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 4.8, 0),
        new THREE.Vector3(0.2, 3.8, 0),
        new THREE.Vector3(0.1, 2.8, 0),
        new THREE.Vector3(0, 1.8, 0),
        new THREE.Vector3(0, 0.35, 0),
      ])
  );

  // Initial gentle push on mount to get the card swaying smoothly
  useEffect(() => {
    const timer = setTimeout(() => {
      if (card.current) {
        card.current.applyImpulse({ x: 1.8, y: 0.2, z: -1.2 }, true);
      }
    }, 200);
    return () => clearTimeout(timer);
  }, []);

  useFrame((state) => {
    // Handle dragging
    if (dragged && card.current) {
      const vec = new THREE.Vector3(state.pointer.x, state.pointer.y, 0.5).unproject(
        state.camera
      );
      const dir = vec.sub(state.camera.position).normalize();
      const distance = -state.camera.position.z / dir.z;
      const targetPos = state.camera.position.clone().add(dir.multiplyScalar(distance));

      card.current.setNextKinematicTranslation({
        x: targetPos.x - dragged.x,
        y: targetPos.y - dragged.y,
        z: targetPos.z - dragged.z,
      });
      card.current.wakeUp();
    }

    // Push reaction on hover if not dragging
    if (hovered && !dragged && card.current) {
      card.current.applyImpulse(
        {
          x: state.pointer.x * 0.05,
          y: 0,
          z: state.pointer.y * 0.05,
        },
        true
      );
    }

    // Update lanyard rope curve
    if (
      fixed.current &&
      j1.current &&
      j2.current &&
      j3.current &&
      card.current &&
      lineRef.current
    ) {
      const p0 = fixed.current.translation();
      const p1 = j1.current.translation();
      const p2 = j2.current.translation();
      const p3 = j3.current.translation();
      const pCard = card.current.translation();
      const qCard = card.current.rotation();

      // Top anchor position on the card
      const localCardTop = new THREE.Vector3(0, 1.45, 0);
      const cardQuat = new THREE.Quaternion(qCard.x, qCard.y, qCard.z, qCard.w);
      const cardTopWorld = localCardTop.applyQuaternion(cardQuat).add(
        new THREE.Vector3(pCard.x, pCard.y, pCard.z)
      );

      curve.points[0].set(p0.x, p0.y, p0.z);
      curve.points[1].set(p1.x, p1.y, p1.z);
      curve.points[2].set(p2.x, p2.y, p2.z);
      curve.points[3].set(p3.x, p3.y, p3.z);
      curve.points[4].copy(cardTopWorld);

      lineRef.current.setPoints(curve.getPoints(36));
    }
  });

  const segmentProps = {
    type: "dynamic",
    colliders: false,
    linearDamping: 1.5,
    angularDamping: 1.5,
  };

  return (
    <group>
      {/* Top Fixed Suspension Anchor Pin */}
      <RigidBody ref={fixed} type="fixed" position={[0, 4.6, 0]}>
        <mesh>
          <cylinderGeometry args={[0.07, 0.07, 0.18, 16]} />
          <meshStandardMaterial color="#94a3b8" roughness={0.3} metalness={0.9} />
        </mesh>
      </RigidBody>

      {/* Rope Segments (invisible colliders that bend like a real lanyard cord) */}
      <RigidBody ref={j1} position={[0.2, 3.8, 0]} {...segmentProps}>
        <BallCollider args={[0.1]} />
      </RigidBody>
      <RigidBody ref={j2} position={[0.1, 2.9, 0]} {...segmentProps}>
        <BallCollider args={[0.1]} />
      </RigidBody>
      <RigidBody ref={j3} position={[0, 2.0, 0]} {...segmentProps}>
        <BallCollider args={[0.1]} />
      </RigidBody>

      {/* Hanging Developer ID Card */}
      <RigidBody
        ref={card}
        position={[0, 0.45, 0]}
        type={dragged ? "kinematicPosition" : "dynamic"}
        linearDamping={0.8}
        angularDamping={0.8}
        colliders={false}
      >
        <CuboidCollider args={[0.85, 1.34, 0.02]} />

        {/* The Card Mesh */}
        <mesh
          geometry={cardGeometry}
          material={cardMaterials}
          castShadow
          receiveShadow
          onPointerDown={(e) => {
            e.stopPropagation();
            if (e.target.setPointerCapture) {
              e.target.setPointerCapture(e.pointerId);
            }
            if (card.current) {
              const trans = card.current.translation();
              setDragged(
                new THREE.Vector3().copy(e.point).sub(new THREE.Vector3(trans.x, trans.y, trans.z))
              );
            }
          }}
          onPointerUp={(e) => {
            e.stopPropagation();
            if (e.target.releasePointerCapture) {
              e.target.releasePointerCapture(e.pointerId);
            }
            setDragged(false);
          }}
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
        >
          {/* Metallic Top Clip */}
          <mesh position={[0, 1.44, 0]}>
            <boxGeometry args={[0.34, 0.2, 0.07]} />
            <meshStandardMaterial color="#cbd5e1" roughness={0.25} metalness={0.9} />
          </mesh>

          {/* Swivel Ring */}
          <mesh position={[0, 1.56, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.08, 0.025, 16, 24]} />
            <meshStandardMaterial color="#94a3b8" roughness={0.2} metalness={0.95} />
          </mesh>
        </mesh>
      </RigidBody>

      {/* The Lanyard Rope MeshLine */}
      <mesh>
        <meshLineGeometry ref={lineRef} />
        {/* @ts-ignore */}
        <meshLineMaterial
          transparent
          lineWidth={0.09}
          color="#2563eb"
          resolution={[width || 800, height || 800]}
          roughness={0.4}
        />
      </mesh>
    </group>
  );
}

/**
 * Static Fallback for Mobile / Low Power Devices / Initial Loading
 */
function StaticCardFallback() {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="flex flex-col items-center justify-center relative w-full h-[520px] select-none">
      {/* Top Anchor Pin */}
      <div className="w-4 h-4 rounded-full bg-zinc-400 border border-zinc-200 shadow-md mb-[-2px] z-20" />

      {/* Hanging Lanyard Strap */}
      <div className="w-10 h-28 bg-gradient-to-b from-blue-700 via-blue-600 to-indigo-900 border-x-2 border-cyan-400/40 shadow-lg flex items-center justify-center">
        <span className="text-[7px] font-mono font-bold tracking-widest text-cyan-200 -rotate-90 uppercase">
          DEV PASS
        </span>
      </div>

      {/* Carabiner Buckle */}
      <div className="w-6 h-6 rounded-sm bg-gradient-to-b from-zinc-300 via-zinc-400 to-zinc-600 border border-zinc-200 shadow-md mb-[-6px] z-20" />

      {/* Flip Card Container on Click / Hover */}
      <div
        onClick={() => setFlipped(!flipped)}
        className="w-[280px] sm:w-[320px] h-[440px] sm:h-[490px] cursor-pointer perspective-1000 transition-transform duration-300 hover:scale-[1.02]"
        title="Click to flip ID Card"
      >
        <div
          className={`relative w-full h-full duration-700 preserve-3d transition-all rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_30px_rgba(56,189,248,0.3)] ${
            flipped ? "rotate-y-180" : ""
          }`}
          style={{
            transformStyle: "preserve-3d",
            transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
          }}
        >
          {/* Front Face */}
          <div
            className="absolute inset-0 w-full h-full rounded-3xl overflow-hidden backface-hidden"
            style={{ backfaceVisibility: "hidden" }}
          >
            <Image
              src="/card-front.png"
              alt="Mohammad Sheyam Hosen ID Card Front"
              fill
              priority
              className="object-contain"
            />
          </div>

          {/* Back Face */}
          <div
            className="absolute inset-0 w-full h-full rounded-3xl overflow-hidden backface-hidden"
            style={{
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
            }}
          >
            <Image
              src="/card-back.png"
              alt="Mohammad Sheyam Hosen ID Card Back"
              fill
              className="object-contain"
            />
          </div>
        </div>
      </div>
      <p className="text-[11px] font-mono text-cyan-400/70 mt-3">
        ✦ Click card to flip • Drag on desktop ✦
      </p>
    </div>
  );
}

/**
 * Main Lanyard Component with Responsive Lazy-Loading & 60fps Optimization
 */
export default function Lanyard() {
  const [mounted, setMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setMounted(true);
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  if (!mounted) {
    return <StaticCardFallback />;
  }

  // Mobile fallback for fast 60fps rendering without WebGL physics overhead on small screens
  if (isMobile) {
    return <StaticCardFallback />;
  }

  return (
    <div className="relative w-full h-[580px] lg:h-[640px] flex items-center justify-center cursor-grab active:cursor-grabbing select-none">
      {/* Hint pill above the canvas */}
      <div className="absolute top-2 right-4 z-10 px-3 py-1 rounded-full bg-blue-950/60 border border-cyan-400/30 text-[10px] font-mono text-cyan-300 pointer-events-none backdrop-blur-md">
        <span>✦ Drag or Push Card ✦</span>
      </div>

      <Canvas
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
        camera={{ position: [0, 1.8, 8.5], fov: 33 }}
        dpr={[1, 1.5]}
        className="w-full h-full !bg-transparent"
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={1.6} />
        <directionalLight position={[5, 10, 6]} intensity={2.2} />
        <directionalLight position={[-5, -8, -5]} intensity={1.2} color="#38bdf8" />
        <directionalLight position={[0, -5, 5]} intensity={0.8} color="#818cf8" />

        <Suspense fallback={null}>
          <Physics gravity={[0, -32, 0]} timeStep={1 / 60} interpolate>
            <CardBand />
          </Physics>
        </Suspense>
      </Canvas>
    </div>
  );
}

