"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useTheme } from "@/components/theme-provider";

export interface StringBackgroundProps {
  linesCount?: number;
  pointsPerLine?: number;
  width?: number;
  depth?: number;
  lightColor?: string;
  darkColor?: string;
  speed?: number;
  waveAmplitude?: number;
}

export function StringBackground({
  linesCount = 50,
  pointsPerLine = 100,
  width = 30,
  depth = 20,
  lightColor = "#4f46e5",
  darkColor = "#8b5cf6",
  speed = 0.35,
  waveAmplitude = 0.9,
}: StringBackgroundProps) {
  const { theme } = useTheme();
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    if (theme === "system") {
      setIsDark(window.matchMedia("(prefers-color-scheme: dark)").matches);
    } else {
      setIsDark(theme === "dark");
    }
  }, [theme]);

  const groupRef = useRef<THREE.Group>(null);

  const geometries = useMemo(() => {
    return Array.from({ length: linesCount }).map((_, i) => {
      const geo = new THREE.BufferGeometry();
      const pos = new Float32Array(pointsPerLine * 3);
      for (let j = 0; j < pointsPerLine; j++) {
        pos[j * 3] = (j / pointsPerLine) * width - width / 2;
        pos[j * 3 + 1] = 0;
        pos[j * 3 + 2] = (i / linesCount) * depth - depth / 2;
      }
      geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
      return geo;
    });
  }, [linesCount, pointsPerLine, width, depth]);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime() * speed;

    groupRef.current.children.forEach((line, i) => {
      const geo = (line as THREE.Line).geometry;
      const pos = geo.attributes.position.array as Float32Array;
      const z = (i / linesCount) * depth - depth / 2;

      for (let j = 0; j < pointsPerLine; j++) {
        const x = pos[j * 3];
        pos[j * 3 + 1] =
          Math.sin(x * 0.4 + t) * Math.cos(z * 0.3 + t * 0.7) * waveAmplitude +
          Math.sin(x * 0.2 - t * 0.4) * (waveAmplitude * 0.45);
      }
      geo.attributes.position.needsUpdate = true;
    });

    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      state.pointer.x * 0.08,
      0.02
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      state.pointer.y * 0.04,
      0.02
    );
  });

  return (
    <group ref={groupRef} position={[0, -2, 0]}>
      {geometries.map((geo, i) => (
        // @ts-expect-error - R3F line vs SVG line type conflict
        <line key={i} geometry={geo}>
          <lineBasicMaterial
            color={isDark ? darkColor : lightColor}
            transparent
            opacity={
              isDark
                ? 0.25 + (i / linesCount) * 0.2
                : 0.4 + (i / linesCount) * 0.3
            }
            depthWrite={false}
            blending={isDark ? THREE.AdditiveBlending : THREE.NormalBlending}
          />
        </line>
      ))}
    </group>
  );
}
