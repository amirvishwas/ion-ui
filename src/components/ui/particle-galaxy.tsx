"use client";

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

function GalaxyParticles() {
  const pointsRef = useRef<THREE.Points>(null);
  const { mouse } = useThree();
  
  const count = 40000;
  
  const [positions, colors] = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const colorInside = new THREE.Color('#ffffff');
    const colorMiddle = new THREE.Color('#8b9bb4');
    const colorOutside = new THREE.Color('#0a1930');
    
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;

      const r = Math.random();
      const radius = Math.pow(r, 1.5) * 16 + 3.5; 
      
      const angle = Math.random() * Math.PI * 2;

      const ySpread = (Math.random() - 0.5) * (Math.pow(r, 2) * 8 + 0.2);

      const xNoise = (Math.random() - 0.5) * 0.5;
      const zNoise = (Math.random() - 0.5) * 0.5;
      
      positions[i3] = Math.cos(angle) * radius + xNoise;
      positions[i3 + 1] = ySpread; 
      positions[i3 + 2] = Math.sin(angle) * radius + zNoise;

      const mixRatio = r; 
      let mixedColor;
      
      if (mixRatio < 0.4) {
        
        mixedColor = colorInside.clone().lerp(colorMiddle, mixRatio / 0.4);
      } else {
        
        mixedColor = colorMiddle.clone().lerp(colorOutside, (mixRatio - 0.4) / 0.6);
      }
      
      colors[i3] = mixedColor.r;
      colors[i3 + 1] = mixedColor.g;
      colors[i3 + 2] = mixedColor.b;
    }
    
    return [positions, colors];
  }, [count]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;

    pointsRef.current.rotation.y -= delta * 0.05;

    const baseTiltX = -Math.PI * 0.25;
    pointsRef.current.rotation.x = baseTiltX + Math.sin(state.clock.elapsedTime * 0.2) * 0.05;
    pointsRef.current.rotation.z = Math.cos(state.clock.elapsedTime * 0.1) * 0.05;

    const targetX = baseTiltX + (mouse.y * 0.15);
    const targetZ = (mouse.x * 0.15);
    
    pointsRef.current.rotation.x += (targetX - pointsRef.current.rotation.x) * 0.05;
    pointsRef.current.rotation.z += (targetZ - pointsRef.current.rotation.z) * 0.05;

    const targetCameraX = mouse.x * 2;
    const targetCameraY = 3 + mouse.y * 2;
    state.camera.position.x += (targetCameraX - state.camera.position.x) * 0.02;
    state.camera.position.y += (targetCameraY - state.camera.position.y) * 0.02;
    state.camera.lookAt(0, 0, 0);
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={colors.length / 3}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        vertexColors={true}
        transparent
        opacity={0.8}
      />
    </points>
  );
}

export function ParticleGalaxy() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-auto bg-[#030305]">
      <Canvas camera={{ position: [0, 3, 12], fov: 60 }}>
        <fog attach="fog" args={['#030305', 5, 25]} />
        <GalaxyParticles />
      </Canvas>
      
      {}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-[#030305]/40 to-[#030305] z-10" />
    </div>
  );
}
