import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Box, Cylinder, Torus } from '@react-three/drei';
import * as THREE from 'three';
import { INDUSTRIAL_COLORS } from './IndustrialParticleSystem';

// Individual Gear/Cog Component
const IndustrialGear = ({ 
  position, 
  size = 1, 
  teeth = 12, 
  rotationSpeed = 1, 
  color = INDUSTRIAL_COLORS.steelGray,
  direction = 1 
}) => {
  const gearRef = useRef();
  const innerGearRef = useRef();
  
  // Create gear geometry
  const gearGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    const outerRadius = size;
    const innerRadius = size * 0.7;
    const toothHeight = size * 0.2;
    const toothWidth = (Math.PI * 2) / teeth / 2;
    
    // Create gear teeth
    for (let i = 0; i < teeth; i++) {
      const angle1 = (i / teeth) * Math.PI * 2;
      const angle2 = ((i + 0.5) / teeth) * Math.PI * 2;
      const angle3 = ((i + 1) / teeth) * Math.PI * 2;
      
      if (i === 0) {
        shape.moveTo(
          Math.cos(angle1) * outerRadius,
          Math.sin(angle1) * outerRadius
        );
      }
      
      // Tooth
      shape.lineTo(
        Math.cos(angle1) * (outerRadius + toothHeight),
        Math.sin(angle1) * (outerRadius + toothHeight)
      );
      shape.lineTo(
        Math.cos(angle2) * (outerRadius + toothHeight),
        Math.sin(angle2) * (outerRadius + toothHeight)
      );
      shape.lineTo(
        Math.cos(angle3) * outerRadius,
        Math.sin(angle3) * outerRadius
      );
    }
    
    const extrudeSettings = {
      depth: size * 0.3,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 2,
      bevelSize: 0.02,
      bevelThickness: 0.02
    };
    
    return new THREE.ExtrudeGeometry(shape, extrudeSettings);
  }, [size, teeth]);
  
  useFrame((state) => {
    if (gearRef.current) {
      gearRef.current.rotation.z += 0.01 * rotationSpeed * direction;
    }
    if (innerGearRef.current) {
      innerGearRef.current.rotation.z -= 0.015 * rotationSpeed * direction;
    }
  });
  
  return (
    <group position={position}>
      {/* Main gear */}
      <mesh ref={gearRef} geometry={gearGeometry}>
        <meshStandardMaterial 
          color={new THREE.Color(color.r, color.g, color.b)}
          metalness={0.8}
          roughness={0.3}
        />
      </mesh>
      
      {/* Inner gear detail */}
      <mesh ref={innerGearRef} position={[0, 0, size * 0.15]}>
        <cylinderGeometry args={[size * 0.3, size * 0.3, size * 0.1, 8]} />
        <meshStandardMaterial 
          color={new THREE.Color(color.r * 0.8, color.g * 0.8, color.b * 0.8)}
          metalness={0.9}
          roughness={0.2}
        />
      </mesh>
    </group>
  );
};

// Industrial Pipe System
const IndustrialPipe = ({ 
  startPosition, 
  endPosition, 
  radius = 0.1, 
  segments = 3,
  color = INDUSTRIAL_COLORS.metallicBlue 
}) => {
  const pipeRef = useRef();
  
  // Calculate pipe segments
  const pipeSegments = useMemo(() => {
    const segments_array = [];
    const start = new THREE.Vector3(...startPosition);
    const end = new THREE.Vector3(...endPosition);
    const direction = end.clone().sub(start);
    const length = direction.length();
    
    // Create pipe segments with joints
    for (let i = 0; i < segments; i++) {
      const t = i / (segments - 1);
      const position = start.clone().add(direction.clone().multiplyScalar(t));
      segments_array.push({
        position: position.toArray(),
        length: length / segments,
        rotation: [0, 0, Math.atan2(direction.y, direction.x)]
      });
    }
    
    return segments_array;
  }, [startPosition, endPosition, segments]);
  
  useFrame((state) => {
    if (pipeRef.current) {
      // Subtle vibration effect
      const time = state.clock.elapsedTime;
      pipeRef.current.position.y += Math.sin(time * 2) * 0.002;
    }
  });
  
  return (
    <group ref={pipeRef}>
      {pipeSegments.map((segment, index) => (
        <group key={index}>
          {/* Pipe segment */}
          <mesh position={segment.position} rotation={segment.rotation}>
            <cylinderGeometry args={[radius, radius, segment.length, 8]} />
            <meshStandardMaterial 
              color={new THREE.Color(color.r, color.g, color.b)}
              metalness={0.7}
              roughness={0.4}
            />
          </mesh>
          
          {/* Pipe joint */}
          {index < pipeSegments.length - 1 && (
            <mesh position={segment.position}>
              <sphereGeometry args={[radius * 1.3, 8, 8]} />
              <meshStandardMaterial 
                color={new THREE.Color(color.r * 0.9, color.g * 0.9, color.b * 0.9)}
                metalness={0.8}
                roughness={0.3}
              />
            </mesh>
          )}
        </group>
      ))}
    </group>
  );
};

// Factory Machinery Block
const MachineryBlock = ({ 
  position, 
  size = [1, 1, 1], 
  color = INDUSTRIAL_COLORS.darkCharcoal,
  animationType = 'pulse' 
}) => {
  const blockRef = useRef();
  const detailsRef = useRef();
  
  useFrame((state) => {
    if (!blockRef.current) return;
    
    const time = state.clock.elapsedTime;
    
    switch (animationType) {
      case 'pulse':
        const scale = 1 + Math.sin(time * 2) * 0.05;
        blockRef.current.scale.setScalar(scale);
        break;
      case 'rotate':
        blockRef.current.rotation.y += 0.005;
        break;
      case 'vibrate':
        blockRef.current.position.x = position[0] + Math.sin(time * 10) * 0.01;
        blockRef.current.position.z = position[2] + Math.cos(time * 8) * 0.01;
        break;
      default:
        break;
    }
    
    // Details animation
    if (detailsRef.current) {
      detailsRef.current.rotation.x = time * 0.5;
    }
  });
  
  return (
    <group position={position}>
      {/* Main machinery block */}
      <mesh ref={blockRef}>
        <boxGeometry args={size} />
        <meshStandardMaterial 
          color={new THREE.Color(color.r, color.g, color.b)}
          metalness={0.6}
          roughness={0.5}
        />
      </mesh>
      
      {/* Industrial details */}
      <group ref={detailsRef}>
        {/* Control panel */}
        <mesh position={[size[0] * 0.4, size[1] * 0.3, size[2] * 0.51]}>
          <boxGeometry args={[size[0] * 0.3, size[1] * 0.2, 0.05]} />
          <meshStandardMaterial 
            color={new THREE.Color(INDUSTRIAL_COLORS.warningYellow.r, INDUSTRIAL_COLORS.warningYellow.g, INDUSTRIAL_COLORS.warningYellow.b)}
            metalness={0.3}
            roughness={0.7}
          />
        </mesh>
        
        {/* Pipes */}
        <mesh position={[0, size[1] * 0.6, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.05, 0.05, size[0] * 0.8, 6]} />
          <meshStandardMaterial 
            color={new THREE.Color(INDUSTRIAL_COLORS.metallicBlue.r, INDUSTRIAL_COLORS.metallicBlue.g, INDUSTRIAL_COLORS.metallicBlue.b)}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
      </group>
    </group>
  );
};

// Industrial Grid Framework
const IndustrialFramework = ({ 
  gridSize = 5, 
  spacing = 2, 
  height = 0.1,
  color = INDUSTRIAL_COLORS.steelGray 
}) => {
  const frameworkRef = useRef();
  
  const gridElements = useMemo(() => {
    const elements = [];
    const halfGrid = gridSize / 2;
    
    // Horizontal lines
    for (let i = 0; i <= gridSize; i++) {
      elements.push({
        type: 'horizontal',
        position: [0, 0, (i - halfGrid) * spacing],
        size: [gridSize * spacing, height, height]
      });
    }
    
    // Vertical lines
    for (let i = 0; i <= gridSize; i++) {
      elements.push({
        type: 'vertical',
        position: [(i - halfGrid) * spacing, 0, 0],
        size: [height, height, gridSize * spacing]
      });
    }
    
    return elements;
  }, [gridSize, spacing, height]);
  
  useFrame((state) => {
    if (frameworkRef.current) {
      const time = state.clock.elapsedTime;
      frameworkRef.current.position.y = Math.sin(time * 0.5) * 0.1;
    }
  });
  
  return (
    <group ref={frameworkRef}>
      {gridElements.map((element, index) => (
        <mesh key={index} position={element.position}>
          <boxGeometry args={element.size} />
          <meshStandardMaterial 
            color={new THREE.Color(color.r, color.g, color.b)}
            metalness={0.7}
            roughness={0.4}
            transparent
            opacity={0.6}
          />
        </mesh>
      ))}
    </group>
  );
};

// Main Industrial Geometry Component
const IndustrialGeometry = ({ count = 8, variant = 'mixed' }) => {
  const industrialElements = useMemo(() => {
    const elements = [];
    
    for (let i = 0; i < count; i++) {
      const elementType = variant === 'mixed' 
        ? ['gear', 'machinery', 'pipe', 'framework'][Math.floor(Math.random() * 4)]
        : variant;
      
      const basePosition = [
        (Math.random() - 0.5) * 16,
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 8
      ];
      
      switch (elementType) {
        case 'gear':
          elements.push({
            id: i,
            type: 'gear',
            position: basePosition,
            size: 0.5 + Math.random() * 0.8,
            teeth: 8 + Math.floor(Math.random() * 8),
            rotationSpeed: 0.5 + Math.random() * 1,
            direction: Math.random() > 0.5 ? 1 : -1,
            color: [INDUSTRIAL_COLORS.steelGray, INDUSTRIAL_COLORS.metallicBlue][Math.floor(Math.random() * 2)]
          });
          break;
          
        case 'machinery':
          elements.push({
            id: i,
            type: 'machinery',
            position: basePosition,
            size: [
              0.8 + Math.random() * 1.2,
              0.6 + Math.random() * 1,
              0.8 + Math.random() * 1.2
            ],
            animationType: ['pulse', 'rotate', 'vibrate'][Math.floor(Math.random() * 3)],
            color: [INDUSTRIAL_COLORS.darkCharcoal, INDUSTRIAL_COLORS.steelGray][Math.floor(Math.random() * 2)]
          });
          break;
          
        case 'pipe':
          const endPosition = [
            basePosition[0] + (Math.random() - 0.5) * 6,
            basePosition[1] + (Math.random() - 0.5) * 4,
            basePosition[2] + (Math.random() - 0.5) * 4
          ];
          elements.push({
            id: i,
            type: 'pipe',
            startPosition: basePosition,
            endPosition: endPosition,
            radius: 0.08 + Math.random() * 0.12,
            segments: 2 + Math.floor(Math.random() * 3),
            color: INDUSTRIAL_COLORS.metallicBlue
          });
          break;
          
        case 'framework':
          elements.push({
            id: i,
            type: 'framework',
            position: basePosition,
            gridSize: 3 + Math.floor(Math.random() * 3),
            spacing: 0.8 + Math.random() * 0.4,
            color: INDUSTRIAL_COLORS.steelGray
          });
          break;
          
        default:
          break;
      }
    }
    
    return elements;
  }, [count, variant]);
  
  return (
    <group>
      {industrialElements.map((element) => {
        switch (element.type) {
          case 'gear':
            return (
              <IndustrialGear
                key={element.id}
                position={element.position}
                size={element.size}
                teeth={element.teeth}
                rotationSpeed={element.rotationSpeed}
                direction={element.direction}
                color={element.color}
              />
            );
            
          case 'machinery':
            return (
              <MachineryBlock
                key={element.id}
                position={element.position}
                size={element.size}
                animationType={element.animationType}
                color={element.color}
              />
            );
            
          case 'pipe':
            return (
              <IndustrialPipe
                key={element.id}
                startPosition={element.startPosition}
                endPosition={element.endPosition}
                radius={element.radius}
                segments={element.segments}
                color={element.color}
              />
            );
            
          case 'framework':
            return (
              <IndustrialFramework
                key={element.id}
                gridSize={element.gridSize}
                spacing={element.spacing}
                color={element.color}
              />
            );
            
          default:
            return null;
        }
      })}
    </group>
  );
};

// Preset configurations for different sections
export const HeroIndustrialGeometry = () => (
  <IndustrialGeometry 
    count={6}
    variant="mixed"
  />
);

export const SectionIndustrialGeometry = ({ variant = 'gears' }) => {
  const variants = {
    gears: 'gear',
    machinery: 'machinery',
    pipes: 'pipe',
    framework: 'framework',
    mixed: 'mixed'
  };
  
  return (
    <IndustrialGeometry 
      count={4}
      variant={variants[variant] || 'mixed'}
    />
  );
};

export default IndustrialGeometry;
export { IndustrialGear, IndustrialPipe, MachineryBlock, IndustrialFramework };
