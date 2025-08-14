import React, { useRef, useMemo, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useMousePosition, use3DMousePosition, use3DHover } from '../../utils/mouseTracking';
import { INDUSTRIAL_COLORS } from './IndustrialParticleSystem';

// Interactive Gear that responds to mouse
const InteractiveGear = ({ 
  position, 
  size = 1, 
  teeth = 12, 
  baseRotationSpeed = 1, 
  color = INDUSTRIAL_COLORS.steelGray,
  direction = 1,
  mouseInfluence = 1
}) => {
  const gearRef = useRef();
  const innerGearRef = useRef();
  const [isHovered, setIsHovered] = useState(false);
  
  const mousePos = use3DMousePosition({ parallaxStrength: 0.3 });
  
  // Create gear geometry
  const gearGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    const outerRadius = size;
    const innerRadius = size * 0.7;
    const toothHeight = size * 0.2;
    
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
    if (!gearRef.current) return;
    
    const time = state.clock.elapsedTime;
    
    // Calculate distance from mouse to gear
    const gearWorldPos = new THREE.Vector3(...position);
    const mouseDistance = Math.sqrt(
      Math.pow(mousePos.x - gearWorldPos.x, 2) + 
      Math.pow(mousePos.y - gearWorldPos.y, 2)
    );
    
    // Mouse influence on rotation speed
    const mouseInfluenceStrength = Math.max(0, 3 - mouseDistance) / 3;
    const dynamicSpeed = baseRotationSpeed + (mouseInfluenceStrength * 2 * mouseInfluence);
    
    // Apply rotation
    gearRef.current.rotation.z += 0.01 * dynamicSpeed * direction;
    
    // Mouse parallax effect
    gearRef.current.position.x = position[0] + mousePos.x * 0.5;
    gearRef.current.position.y = position[1] + mousePos.y * 0.5;
    
    // Hover effects
    const targetScale = mouseInfluenceStrength > 0.5 ? 1.1 : 1.0;
    gearRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
    
    // Inner gear counter-rotation
    if (innerGearRef.current) {
      innerGearRef.current.rotation.z -= 0.015 * dynamicSpeed * direction;
    }
  });
  
  return (
    <group position={position}>
      {/* Main gear */}
      <mesh 
        ref={gearRef} 
        geometry={gearGeometry}
        onPointerEnter={() => setIsHovered(true)}
        onPointerLeave={() => setIsHovered(false)}
      >
        <meshStandardMaterial 
          color={new THREE.Color(
            isHovered ? color.r * 1.2 : color.r,
            isHovered ? color.g * 1.2 : color.g,
            isHovered ? color.b * 1.2 : color.b
          )}
          metalness={isHovered ? 0.9 : 0.8}
          roughness={isHovered ? 0.2 : 0.3}
          emissive={isHovered ? new THREE.Color(0.1, 0.1, 0.1) : new THREE.Color(0, 0, 0)}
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

// Interactive Machinery that pulses with mouse proximity
const InteractiveMachinery = ({ 
  position, 
  size = [1, 1, 1], 
  color = INDUSTRIAL_COLORS.darkCharcoal,
  mouseInfluence = 1
}) => {
  const blockRef = useRef();
  const detailsRef = useRef();
  const [isActive, setIsActive] = useState(false);
  
  const mousePos = use3DMousePosition({ parallaxStrength: 0.2 });
  
  useFrame((state) => {
    if (!blockRef.current) return;
    
    const time = state.clock.elapsedTime;
    
    // Calculate mouse proximity
    const machineWorldPos = new THREE.Vector3(...position);
    const mouseDistance = Math.sqrt(
      Math.pow(mousePos.x - machineWorldPos.x, 2) + 
      Math.pow(mousePos.y - machineWorldPos.y, 2)
    );
    
    const proximity = Math.max(0, 4 - mouseDistance) / 4;
    const isNearMouse = proximity > 0.3;
    
    if (isNearMouse !== isActive) {
      setIsActive(isNearMouse);
    }
    
    // Dynamic pulsing based on mouse proximity
    const pulseIntensity = proximity * mouseInfluence;
    const scale = 1 + Math.sin(time * (2 + pulseIntensity * 3)) * (0.05 + pulseIntensity * 0.1);
    blockRef.current.scale.setScalar(scale);
    
    // Mouse parallax
    blockRef.current.position.x = position[0] + mousePos.x * 0.3;
    blockRef.current.position.y = position[1] + mousePos.y * 0.3;
    
    // Vibration when active
    if (isActive) {
      blockRef.current.position.x += Math.sin(time * 15) * 0.02;
      blockRef.current.position.z = position[2] + Math.cos(time * 12) * 0.02;
    }
    
    // Details animation
    if (detailsRef.current) {
      detailsRef.current.rotation.x = time * (0.5 + proximity);
      detailsRef.current.rotation.y = Math.sin(time * 0.3) * proximity * 0.5;
    }
  });
  
  return (
    <group position={position}>
      {/* Main machinery block */}
      <mesh ref={blockRef}>
        <boxGeometry args={size} />
        <meshStandardMaterial 
          color={new THREE.Color(
            isActive ? color.r * 1.3 : color.r,
            isActive ? color.g * 1.3 : color.g,
            isActive ? color.b * 1.3 : color.b
          )}
          metalness={isActive ? 0.8 : 0.6}
          roughness={isActive ? 0.3 : 0.5}
          emissive={isActive ? new THREE.Color(0.05, 0.05, 0.1) : new THREE.Color(0, 0, 0)}
        />
      </mesh>
      
      {/* Industrial details */}
      <group ref={detailsRef}>
        {/* Control panel */}
        <mesh position={[size[0] * 0.4, size[1] * 0.3, size[2] * 0.51]}>
          <boxGeometry args={[size[0] * 0.3, size[1] * 0.2, 0.05]} />
          <meshStandardMaterial 
            color={new THREE.Color(
              INDUSTRIAL_COLORS.warningYellow.r * (isActive ? 1.5 : 1),
              INDUSTRIAL_COLORS.warningYellow.g * (isActive ? 1.5 : 1),
              INDUSTRIAL_COLORS.warningYellow.b * (isActive ? 1.5 : 1)
            )}
            metalness={0.3}
            roughness={0.7}
            emissive={isActive ? new THREE.Color(0.1, 0.1, 0) : new THREE.Color(0, 0, 0)}
          />
        </mesh>
        
        {/* Pipes */}
        <mesh position={[0, size[1] * 0.6, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.05, 0.05, size[0] * 0.8, 6]} />
          <meshStandardMaterial 
            color={new THREE.Color(
              INDUSTRIAL_COLORS.metallicBlue.r,
              INDUSTRIAL_COLORS.metallicBlue.g,
              INDUSTRIAL_COLORS.metallicBlue.b
            )}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
      </group>
    </group>
  );
};

// Interactive Pipe that glows with mouse proximity
const InteractivePipe = ({ 
  startPosition, 
  endPosition, 
  radius = 0.1, 
  segments = 3,
  color = INDUSTRIAL_COLORS.metallicBlue,
  mouseInfluence = 1
}) => {
  const pipeRef = useRef();
  const [glowIntensity, setGlowIntensity] = useState(0);
  
  const mousePos = use3DMousePosition({ parallaxStrength: 0.1 });
  
  // Calculate pipe segments
  const pipeSegments = useMemo(() => {
    const segments_array = [];
    const start = new THREE.Vector3(...startPosition);
    const end = new THREE.Vector3(...endPosition);
    const direction = end.clone().sub(start);
    const length = direction.length();
    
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
    if (!pipeRef.current) return;
    
    const time = state.clock.elapsedTime;
    
    // Calculate average distance to pipe segments
    let totalDistance = 0;
    pipeSegments.forEach(segment => {
      const segmentPos = new THREE.Vector3(...segment.position);
      const distance = Math.sqrt(
        Math.pow(mousePos.x - segmentPos.x, 2) + 
        Math.pow(mousePos.y - segmentPos.y, 2)
      );
      totalDistance += distance;
    });
    
    const avgDistance = totalDistance / pipeSegments.length;
    const proximity = Math.max(0, 3 - avgDistance) / 3;
    setGlowIntensity(proximity * mouseInfluence);
    
    // Subtle vibration
    pipeRef.current.position.y = Math.sin(time * 2) * 0.002;
    
    // Mouse parallax for entire pipe system
    pipeRef.current.position.x = mousePos.x * 0.1;
    pipeRef.current.position.z = mousePos.y * 0.1;
  });
  
  return (
    <group ref={pipeRef}>
      {pipeSegments.map((segment, index) => (
        <group key={index}>
          {/* Pipe segment */}
          <mesh position={segment.position} rotation={segment.rotation}>
            <cylinderGeometry args={[radius, radius, segment.length, 8]} />
            <meshStandardMaterial 
              color={new THREE.Color(
                color.r + glowIntensity * 0.3,
                color.g + glowIntensity * 0.3,
                color.b + glowIntensity * 0.3
              )}
              metalness={0.7 + glowIntensity * 0.2}
              roughness={0.4 - glowIntensity * 0.2}
              emissive={new THREE.Color(
                glowIntensity * 0.1,
                glowIntensity * 0.1,
                glowIntensity * 0.2
              )}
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

// Main Interactive Industrial Geometry Component
const InteractiveIndustrialGeometry = ({ 
  count = 8, 
  variant = 'mixed',
  mouseInfluence = 1,
  enableParallax = true
}) => {
  const groupRef = useRef();
  const mousePos = use3DMousePosition({ parallaxStrength: enableParallax ? 0.1 : 0 });
  
  const industrialElements = useMemo(() => {
    const elements = [];
    
    for (let i = 0; i < count; i++) {
      const elementType = variant === 'mixed' 
        ? ['gear', 'machinery', 'pipe'][Math.floor(Math.random() * 3)]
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
            baseRotationSpeed: 0.5 + Math.random() * 1,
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
          
        default:
          break;
      }
    }
    
    return elements;
  }, [count, variant]);
  
  useFrame(() => {
    if (groupRef.current && enableParallax) {
      // Global parallax effect for the entire group
      groupRef.current.rotation.x = mousePos.y * 0.05;
      groupRef.current.rotation.y = mousePos.x * 0.05;
    }
  });
  
  return (
    <group ref={groupRef}>
      {industrialElements.map((element) => {
        switch (element.type) {
          case 'gear':
            return (
              <InteractiveGear
                key={element.id}
                position={element.position}
                size={element.size}
                teeth={element.teeth}
                baseRotationSpeed={element.baseRotationSpeed}
                direction={element.direction}
                color={element.color}
                mouseInfluence={mouseInfluence}
              />
            );
            
          case 'machinery':
            return (
              <InteractiveMachinery
                key={element.id}
                position={element.position}
                size={element.size}
                color={element.color}
                mouseInfluence={mouseInfluence}
              />
            );
            
          case 'pipe':
            return (
              <InteractivePipe
                key={element.id}
                startPosition={element.startPosition}
                endPosition={element.endPosition}
                radius={element.radius}
                segments={element.segments}
                color={element.color}
                mouseInfluence={mouseInfluence}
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
export const HeroInteractiveGeometry = () => (
  <InteractiveIndustrialGeometry 
    count={6}
    variant="mixed"
    mouseInfluence={1.2}
    enableParallax={true}
  />
);

export const SectionInteractiveGeometry = ({ variant = 'gears', mouseInfluence = 0.8 }) => {
  const variants = {
    gears: 'gear',
    machinery: 'machinery',
    pipes: 'pipe',
    mixed: 'mixed'
  };
  
  return (
    <InteractiveIndustrialGeometry 
      count={4}
      variant={variants[variant] || 'mixed'}
      mouseInfluence={mouseInfluence}
      enableParallax={true}
    />
  );
};

export default InteractiveIndustrialGeometry;
export { InteractiveGear, InteractiveMachinery, InteractivePipe };
