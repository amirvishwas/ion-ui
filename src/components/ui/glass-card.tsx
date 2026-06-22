"use client";

import React, { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, MeshTransmissionMaterial, RoundedBox, Image as DreiImage, Html } from "@react-three/drei";
import * as THREE from "three";
import { cn } from "@/lib/utils";

interface GlassCardProps {
  className?: string;
  bgImage?: string;
  size?: "sm" | "md" | "lg";
  customWidth?: number;
  variant?: "3d" | "2d";
  children?: React.ReactNode;
}

const sizeMap = {
  sm: { args: [2.0, 2.0, 0.05], html: "w-[200px] h-[200px]" },
  md: { args: [2.8, 2.8, 0.05], html: "w-[280px] h-[280px]" },
  lg: { args: [3.8, 3.8, 0.05], html: "w-[380px] h-[380px]" }
};

/* ────────────────────────────────────────────────────────────
   3D WEBGL IMPLEMENTATION
────────────────────────────────────────────────────────────── */
function GlassObject3D({ size = "md", customWidth, isHovered, children }: { size?: "sm" | "md" | "lg"; customWidth?: number; isHovered: boolean; children?: React.ReactNode }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    
    // Only rotate if hovering over the main container. Otherwise, return to flat.
    const targetX = isHovered ? state.pointer.x * 0.4 : 0;
    const targetY = isHovered ? state.pointer.y * -0.4 : 0;

    // Lerp towards target rotation for smooth movement
    meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, targetX, 0.08);
    meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, targetY, 0.08);
  });

  const currentSize = sizeMap[size];
  const finalWidth = customWidth ?? currentSize.args[0];
  const finalHeight = currentSize.args[1];
  const finalDepth = currentSize.args[2];

  return (
    <RoundedBox 
      ref={meshRef} 
      args={[finalWidth, finalHeight, finalDepth]}
      radius={0.25} 
      smoothness={8} 
      position={[0, 0, 0]}
    >
      <MeshTransmissionMaterial
        backside
        samples={8}
        thickness={0.8}
        chromaticAberration={0.05}
        anisotropy={0.1}
        distortion={0.0}
        distortionScale={0.3}
        temporalDistortion={0.0}
        iridescence={0.5}
        iridescenceIOR={1}
        iridescenceThicknessRange={[0, 1400]}
        clearcoat={1}
        clearcoatRoughness={0.1}
        roughness={0.15}
        transmission={1}
        ior={1.5}
        color="#eaf3ff"
      />
      {children && (
        <Html transform wrapperClass="glass-card-content" distanceFactor={2.5} position={[0, 0, 0.03]} style={{ pointerEvents: 'none' }}>
          <div 
            className="flex flex-col items-center justify-center p-8 text-white select-none pointer-events-auto"
            style={{ width: `${finalWidth * 100}px`, height: `${finalHeight * 100}px` }}
          >
            {children}
          </div>
        </Html>
      )}
    </RoundedBox>
  );
}

function Scene({ bgImage, size, customWidth, isHovered, children }: GlassCardProps & { isHovered: boolean }) {
  return (
    <>
      <Environment preset="city" />
      {bgImage ? (
        <DreiImage url={bgImage} position={[0, 0, -2.5]} scale={[10, 6]} opacity={1} />
      ) : (
        <group position={[0, 0, -1.5]}>
          <mesh position={[-1.2, 1, 0]}>
            <sphereGeometry args={[0.8, 64, 64]} />
            <meshPhysicalMaterial color="#c026d3" roughness={0.2} metalness={0.1} />
          </mesh>
          <mesh position={[1.2, -0.8, -0.5]}>
            <sphereGeometry args={[1, 64, 64]} />
            <meshPhysicalMaterial color="#3b82f6" roughness={0.2} metalness={0.1} />
          </mesh>
        </group>
      )}
      <GlassObject3D size={size} customWidth={customWidth} isHovered={isHovered}>{children}</GlassObject3D>
    </>
  );
}

function GlassCard3D({ className, bgImage, size = "md", customWidth, children }: GlassCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <div 
      className={cn("relative w-full h-full rounded-2xl overflow-hidden bg-[#0f172a]", className)}
      onPointerEnter={() => setIsHovered(true)}
      onPointerLeave={() => setIsHovered(false)}
    >
      <Canvas camera={{ position: [0, 0, 5.5], fov: 45 }}>
        <ambientLight intensity={0.7} />
        <directionalLight position={[10, 10, 10]} intensity={2} />
        <spotLight position={[-10, 10, 10]} intensity={1.5} color="#c026d3" />
        <Scene bgImage={bgImage} size={size} customWidth={customWidth} isHovered={isHovered}>{children}</Scene>
      </Canvas>
    </div>
  );
}

/* ────────────────────────────────────────────────────────────
   2D CSS IMPLEMENTATION
────────────────────────────────────────────────────────────── */
function GlassCard2D({ className, bgImage, size = "md", customWidth, children }: GlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const currentSize = sizeMap[size];
  const finalWidth = customWidth ? customWidth * 100 : currentSize.args[0] * 100;
  const finalHeight = currentSize.args[1] * 100;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -12; // Max 12deg
    const rotateY = ((x - centerX) / centerX) * 12;
    
    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg)`;
  };

  return (
    <div className={cn("relative w-full h-full rounded-2xl overflow-hidden bg-[#0f172a] flex items-center justify-center", className)}>
      {/* Background Layer */}
      <div className="absolute inset-0 pointer-events-none">
        {bgImage ? (
          <img src={bgImage} alt="Background" className="w-full h-full object-cover opacity-90" />
        ) : (
          <div className="relative w-full h-full flex items-center justify-center">
            <div className="absolute w-[180px] h-[180px] bg-fuchsia-600 rounded-full blur-2xl opacity-80 -translate-x-20 -translate-y-16" />
            <div className="absolute w-[220px] h-[220px] bg-blue-500 rounded-full blur-2xl opacity-80 translate-x-20 translate-y-12" />
          </div>
        )}
      </div>

      {/* 2D Glass Card */}
      <div 
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative z-10 flex flex-col items-center justify-center p-8 text-white rounded-3xl transition-transform duration-200 ease-out"
        style={{
          width: `${finalWidth}px`,
          height: `${finalHeight}px`,
          background: "linear-gradient(135deg, rgba(234, 243, 255, 0.15), rgba(234, 243, 255, 0.05))",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          border: "1px solid rgba(255, 255, 255, 0.15)",
          borderTop: "1px solid rgba(255, 255, 255, 0.35)",
          borderLeft: "1px solid rgba(255, 255, 255, 0.25)",
          boxShadow: "0 10px 40px -10px rgba(0,0,0,0.4), inset 0 0 20px rgba(255,255,255,0.08)"
        }}
      >
        {children}
      </div>
    </div>
  );
}

/* ────────────────────────────────────────────────────────────
   MAIN EXPORT
────────────────────────────────────────────────────────────── */
export function GlassCard(props: GlassCardProps) {
  if (props.variant === "2d") {
    return <GlassCard2D {...props} />;
  }
  return <GlassCard3D {...props} />;
}
