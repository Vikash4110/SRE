import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere, Box, Octahedron, Torus } from '@react-three/drei';
import * as THREE from 'three';

// Individual floating shape component
const FloatingShape = ({ 
  geometry, 
  position, 
  color, 
  speed = 1, 
  rotationSpeed = 1,
  floatSpeed = 1,
  direction = 'up',
  delay = 0
}) => {
  const meshRef = useRef();
  const materialRef = useRef();
  
  // Animation directions
  const directions = {
    up: [0, 1, 0],
    down: [0, -1, 0],
    left: [-1, 0, 0],
    right: [1, 0, 0],
    diagonal: [1, 1, 0],
    circular: [0, 0, 1]
  };
  
  const moveDirection = directions[direction] || directions.up;
  
  useFrame((state) => {
    if (!meshRef.current || !materialRef.current) return;
    
    const time = state.clock.elapsedTime + delay;
    
    // Floating animation
    meshRef.current.position.y = position[1] + Math.sin(time * floatSpeed) * 0.5;
    meshRef.current.position.x = position[0] + Math.sin(time * speed * 0.5) * moveDirection[0] * 0.3;
    meshRef.current.position.z = position[2] + Math.cos(time * speed * 0.3) * moveDirection[2] * 0.2;
    
    // Rotation animation
    meshRef.current.rotation.x += 0.01 * rotationSpeed * moveDirection[0];
    meshRef.current.rotation.y += 0.01 * rotationSpeed * moveDirection[1];
    meshRef.current.rotation.z += 0.01 * rotationSpeed * moveDirection[2];
    
    // Material animation
    if (materialRef.current.distort !== undefined) {
      materialRef.current.distort = 0.1 + Math.sin(time * 2) * 0.05;
    }
    
    // Color pulsing
    const intensity = 0.8 + Math.sin(time * 3) * 0.2;
    materialRef.current.color.setRGB(
      color.r * intensity,
      color.g * intensity,
      color.b * intensity
    );
  });
  
  const ShapeComponent = geometry;
  
  return (
    <Float
      speed={floatSpeed}
      rotationIntensity={0.5}
      floatIntensity={0.5}
    >
      <ShapeComponent
        ref={meshRef}
        position={position}
        args={geometry === Sphere ? [0.5, 32, 32] : 
              geometry === Box ? [1, 1, 1] :
              geometry === Octahedron ? [0.7] :
              geometry === Torus ? [0.5, 0.2, 16, 32] : [0.5]}
      >
        <MeshDistortMaterial
          ref={materialRef}
          color={new THREE.Color(color.r, color.g, color.b)}
          transparent
          opacity={0.8}
          distort={0.1}
          speed={2}
          roughness={0.1}
          metalness={0.8}
        />
      </ShapeComponent>
    </Float>
  );
};

// Main FloatingGeometry component
const FloatingGeometry = ({ count = 12, colors = null }) => {
  // Default color palette based on theme
  const defaultColors = [
    { r: 0.976, g: 0.451, b: 0.086 }, // Primary orange
    { r: 0.918, g: 0.345, b: 0.047 }, // Darker orange
    { r: 0.251, g: 0.318, b: 0.427 }, // Secondary blue
    { r: 0.118, g: 0.161, b: 0.267 }, // Dark blue
    { r: 0.988, g: 0.929, b: 0.831 }, // Light orange
  ];
  
  const colorPalette = colors || defaultColors;
  
  // Generate shapes configuration
  const shapes = useMemo(() => {
    const geometries = [Sphere, Box, Octahedron, Torus];
    const directions = ['up', 'down', 'left', 'right', 'diagonal', 'circular'];
    
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      geometry: geometries[Math.floor(Math.random() * geometries.length)],
      position: [
        (Math.random() - 0.5) * 20, // x: -10 to 10
        (Math.random() - 0.5) * 15, // y: -7.5 to 7.5
        (Math.random() - 0.5) * 10  // z: -5 to 5
      ],
      color: colorPalette[Math.floor(Math.random() * colorPalette.length)],
      speed: 0.5 + Math.random() * 1.5,
      rotationSpeed: 0.5 + Math.random() * 1,
      floatSpeed: 0.8 + Math.random() * 1.2,
      direction: directions[Math.floor(Math.random() * directions.length)],
      delay: Math.random() * Math.PI * 2
    }));
  }, [count, colorPalette]);
  
  return (
    <group>
      {shapes.map((shape) => (
        <FloatingShape
          key={shape.id}
          geometry={shape.geometry}
          position={shape.position}
          color={shape.color}
          speed={shape.speed}
          rotationSpeed={shape.rotationSpeed}
          floatSpeed={shape.floatSpeed}
          direction={shape.direction}
          delay={shape.delay}
        />
      ))}
    </group>
  );
};

// Preset configurations for different sections
export const HeroGeometry = () => (
  <FloatingGeometry 
    count={8}
    colors={[
      { r: 0.976, g: 0.451, b: 0.086 }, // Primary orange
      { r: 0.918, g: 0.345, b: 0.047 }, // Darker orange
      { r: 1, g: 1, b: 1 }, // White
    ]}
  />
);

export const SectionGeometry = ({ variant = 'default' }) => {
  const variants = {
    default: [
      { r: 0.976, g: 0.451, b: 0.086 },
      { r: 0.251, g: 0.318, b: 0.427 },
    ],
    blue: [
      { r: 0.251, g: 0.318, b: 0.427 },
      { r: 0.118, g: 0.161, b: 0.267 },
    ],
    orange: [
      { r: 0.976, g: 0.451, b: 0.086 },
      { r: 0.918, g: 0.345, b: 0.047 },
    ]
  };
  
  return (
    <FloatingGeometry 
      count={6}
      colors={variants[variant] || variants.default}
    />
  );
};

export default FloatingGeometry;
