import React, { useRef, useMemo, memo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Industrial color palette
const INDUSTRIAL_COLORS = {
  steelGray: { r: 0.29, g: 0.33, b: 0.41 },
  darkCharcoal: { r: 0.10, g: 0.13, b: 0.17 },
  industrialOrange: { r: 1.0, g: 0.55, b: 0.0 },
  safetyOrange: { r: 1.0, g: 0.42, b: 0.21 },
  metallicBlue: { r: 0.17, g: 0.42, b: 0.69 },
  warningYellow: { r: 0.96, g: 0.62, b: 0.04 },
  sparkWhite: { r: 1.0, g: 0.95, b: 0.8 }
};

// Conveyor Belt Particles - Linear industrial movement
const ConveyorBeltParticles = memo(({ beltCount = 3, speed = 1 }) => {
  const groupRef = useRef();
  
  const conveyorBelts = useMemo(() => {
    const count = Math.min(beltCount, 3);
    const particlesPerBelt = 35;
    
    return Array.from({ length: count }, (_, index) => ({
      id: index,
      particles: particlesPerBelt,
      yPosition: -3 + index * 2,
      direction: index % 2 === 0 ? 1 : -1,
      speed: speed * (0.8 + Math.random() * 0.4)
    }));
  }, [beltCount, speed]);
  
  useFrame((state) => {
    if (!groupRef.current) return;
    
    const time = state.clock.elapsedTime;
    
    groupRef.current.children.forEach((child, index) => {
      if (child.geometry) {
        const positions = child.geometry.attributes.position.array;
        const belt = conveyorBelts[index];
        
        for (let i = 0; i < belt.particles; i++) {
          const i3 = i * 3;
          const progress = (time * belt.speed + i * 0.3) % 12 - 6;
          
          // Linear conveyor movement
          positions[i3] = progress * belt.direction;
          positions[i3 + 1] = belt.yPosition + Math.sin(time * 0.5 + i * 0.1) * 0.1;
          positions[i3 + 2] = -2 + index * 1.5;
        }
        
        child.geometry.attributes.position.needsUpdate = true;
      }
    });
  });
  
  return (
    <group ref={groupRef}>
      {conveyorBelts.map((belt) => {
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(belt.particles * 3);
        const colors = new Float32Array(belt.particles * 3);
        
        for (let i = 0; i < belt.particles; i++) {
          const i3 = i * 3;
          positions[i3] = 0;
          positions[i3 + 1] = belt.yPosition;
          positions[i3 + 2] = -2 + belt.id * 1.5;
          
          // Industrial gray colors for conveyor items
          const color = INDUSTRIAL_COLORS.steelGray;
          colors[i3] = color.r;
          colors[i3 + 1] = color.g;
          colors[i3 + 2] = color.b;
        }
        
        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
        
        const material = new THREE.PointsMaterial({
          size: 0.12,
          vertexColors: true,
          transparent: true,
          opacity: 0.8,
          sizeAttenuation: true,
          depthWrite: false
        });
        
        return <points key={belt.id} geometry={geometry} material={material} />;
      })}
    </group>
  );
});

// Welding Sparks - Bright bursts simulating industrial welding
const WeldingSparks = memo(({ sparkCount = 4, intensity = 1 }) => {
  const groupRef = useRef();
  
  const sparkSources = useMemo(() => {
    const count = Math.min(sparkCount, 4);
    const sparksPerSource = 25;
    
    return Array.from({ length: count }, (_, index) => ({
      id: index,
      particles: sparksPerSource,
      position: [
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 6,
        (Math.random() - 0.5) * 4
      ],
      burstInterval: 2 + Math.random() * 3,
      lastBurst: Math.random() * 5
    }));
  }, [sparkCount]);
  
  useFrame((state) => {
    if (!groupRef.current) return;
    
    const time = state.clock.elapsedTime;
    
    groupRef.current.children.forEach((child, index) => {
      if (child.geometry) {
        const positions = child.geometry.attributes.position.array;
        const colors = child.geometry.attributes.color.array;
        const source = sparkSources[index];
        
        // Check if it's time for a new burst
        const timeSinceLastBurst = time - source.lastBurst;
        const isBursting = timeSinceLastBurst < 0.5; // Burst lasts 0.5 seconds
        
        if (timeSinceLastBurst > source.burstInterval) {
          source.lastBurst = time;
        }
        
        for (let i = 0; i < source.particles; i++) {
          const i3 = i * 3;
          
          if (isBursting) {
            // Explosive spark pattern
            const angle = (i / source.particles) * Math.PI * 2;
            const distance = (timeSinceLastBurst * 4) * intensity;
            const falloff = Math.max(0, 1 - timeSinceLastBurst * 2);
            
            positions[i3] = source.position[0] + Math.cos(angle) * distance;
            positions[i3 + 1] = source.position[1] + Math.sin(angle) * distance - timeSinceLastBurst * 2;
            positions[i3 + 2] = source.position[2] + (Math.random() - 0.5) * distance * 0.5;
            
            // Bright spark colors
            const sparkColor = Math.random() > 0.7 ? INDUSTRIAL_COLORS.sparkWhite : INDUSTRIAL_COLORS.industrialOrange;
            colors[i3] = sparkColor.r * falloff;
            colors[i3 + 1] = sparkColor.g * falloff;
            colors[i3 + 2] = sparkColor.b * falloff;
          } else {
            // Hide particles between bursts
            positions[i3] = source.position[0];
            positions[i3 + 1] = source.position[1];
            positions[i3 + 2] = source.position[2];
            
            colors[i3] = 0;
            colors[i3 + 1] = 0;
            colors[i3 + 2] = 0;
          }
        }
        
        child.geometry.attributes.position.needsUpdate = true;
        child.geometry.attributes.color.needsUpdate = true;
      }
    });
  });
  
  return (
    <group ref={groupRef}>
      {sparkSources.map((source) => {
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(source.particles * 3);
        const colors = new Float32Array(source.particles * 3);
        
        for (let i = 0; i < source.particles; i++) {
          const i3 = i * 3;
          positions[i3] = source.position[0];
          positions[i3 + 1] = source.position[1];
          positions[i3 + 2] = source.position[2];
          
          colors[i3] = 0;
          colors[i3 + 1] = 0;
          colors[i3 + 2] = 0;
        }
        
        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
        
        const material = new THREE.PointsMaterial({
          size: 0.08,
          vertexColors: true,
          transparent: true,
          opacity: 1,
          sizeAttenuation: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending
        });
        
        return <points key={source.id} geometry={geometry} material={material} />;
      })}
    </group>
  );
});

// Factory Steam - Vertical particle streams representing emissions
const FactorySteam = memo(({ steamCount = 3, density = 1 }) => {
  const groupRef = useRef();
  
  const steamStacks = useMemo(() => {
    const count = Math.min(steamCount, 3);
    const particlesPerStack = Math.floor(40 * density);
    
    return Array.from({ length: count }, (_, index) => ({
      id: index,
      particles: particlesPerStack,
      position: [(index - count/2) * 4, -4, -1 - index * 0.5],
      speed: 0.5 + Math.random() * 0.5
    }));
  }, [steamCount, density]);
  
  useFrame((state) => {
    if (!groupRef.current) return;
    
    const time = state.clock.elapsedTime;
    
    groupRef.current.children.forEach((child, index) => {
      if (child.geometry) {
        const positions = child.geometry.attributes.position.array;
        const colors = child.geometry.attributes.color.array;
        const stack = steamStacks[index];
        
        for (let i = 0; i < stack.particles; i++) {
          const i3 = i * 3;
          const lifecycle = (time * stack.speed + i * 0.2) % 8;
          
          // Vertical steam movement with dispersion
          positions[i3] = stack.position[0] + Math.sin(time + i * 0.1) * lifecycle * 0.1;
          positions[i3 + 1] = stack.position[1] + lifecycle;
          positions[i3 + 2] = stack.position[2] + Math.cos(time * 0.5 + i * 0.05) * 0.3;
          
          // Fade out as steam rises
          const opacity = Math.max(0, 1 - lifecycle / 8);
          const steamColor = INDUSTRIAL_COLORS.steelGray;
          colors[i3] = steamColor.r * opacity;
          colors[i3 + 1] = steamColor.g * opacity;
          colors[i3 + 2] = steamColor.b * opacity;
        }
        
        child.geometry.attributes.position.needsUpdate = true;
        child.geometry.attributes.color.needsUpdate = true;
      }
    });
  });
  
  return (
    <group ref={groupRef}>
      {steamStacks.map((stack) => {
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(stack.particles * 3);
        const colors = new Float32Array(stack.particles * 3);
        
        for (let i = 0; i < stack.particles; i++) {
          const i3 = i * 3;
          positions[i3] = stack.position[0];
          positions[i3 + 1] = stack.position[1];
          positions[i3 + 2] = stack.position[2];
          
          colors[i3] = 0;
          colors[i3 + 1] = 0;
          colors[i3 + 2] = 0;
        }
        
        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
        
        const material = new THREE.PointsMaterial({
          size: 0.1,
          vertexColors: true,
          transparent: true,
          opacity: 0.6,
          sizeAttenuation: true,
          depthWrite: false
        });
        
        return <points key={stack.id} geometry={geometry} material={material} />;
      })}
    </group>
  );
});

// Assembly Line Dots - Precise grid-based movements
const AssemblyLineDots = memo(({ gridSize = 8, precision = 1 }) => {
  const meshRef = useRef();
  
  const gridParticles = useMemo(() => {
    const size = gridSize;
    const totalParticles = size * size;
    
    return {
      count: totalParticles,
      gridSize: size,
      spacing: 1.5
    };
  }, [gridSize]);
  
  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(gridParticles.count * 3);
    const colors = new Float32Array(gridParticles.count * 3);
    
    let index = 0;
    for (let x = 0; x < gridParticles.gridSize; x++) {
      for (let z = 0; z < gridParticles.gridSize; z++) {
        const i3 = index * 3;
        
        positions[i3] = (x - gridParticles.gridSize/2) * gridParticles.spacing;
        positions[i3 + 1] = 0;
        positions[i3 + 2] = (z - gridParticles.gridSize/2) * gridParticles.spacing;
        
        // Alternating industrial colors
        const color = (x + z) % 2 === 0 ? INDUSTRIAL_COLORS.metallicBlue : INDUSTRIAL_COLORS.warningYellow;
        colors[i3] = color.r;
        colors[i3 + 1] = color.g;
        colors[i3 + 2] = color.b;
        
        index++;
      }
    }
    
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    
    return geo;
  }, [gridParticles]);
  
  const material = useMemo(() => {
    return new THREE.PointsMaterial({
      size: 0.15,
      vertexColors: true,
      transparent: true,
      opacity: 0.7,
      sizeAttenuation: true,
      depthWrite: false
    });
  }, []);
  
  useFrame((state) => {
    if (!meshRef.current) return;
    
    const time = state.clock.elapsedTime;
    const positions = meshRef.current.geometry.attributes.position.array;
    
    let index = 0;
    for (let x = 0; x < gridParticles.gridSize; x++) {
      for (let z = 0; z < gridParticles.gridSize; z++) {
        const i3 = index * 3;
        
        // Precise mechanical movement
        const phase = (x + z) * 0.5;
        positions[i3 + 1] = Math.sin(time * precision + phase) * 0.3;
        
        index++;
      }
    }
    
    meshRef.current.geometry.attributes.position.needsUpdate = true;
  });
  
  return (
    <points ref={meshRef} geometry={geometry} material={material} />
  );
});

// Main Industrial Particle System
const IndustrialParticleSystem = memo(({ 
  type = 'conveyor', 
  intensity = 'medium',
  ...props 
}) => {
  const settings = useMemo(() => {
    const baseSettings = {
      low: { count: 2, density: 0.7, speed: 0.8 },
      medium: { count: 3, density: 1, speed: 1 },
      high: { count: 4, density: 1.3, speed: 1.2 }
    };
    
    return baseSettings[intensity] || baseSettings.medium;
  }, [intensity]);
  
  switch (type) {
    case 'conveyor':
      return <ConveyorBeltParticles beltCount={settings.count} speed={settings.speed} {...props} />;
    case 'welding':
      return <WeldingSparks sparkCount={settings.count} intensity={settings.density} {...props} />;
    case 'steam':
      return <FactorySteam steamCount={settings.count} density={settings.density} {...props} />;
    case 'assembly':
      return <AssemblyLineDots gridSize={6 + settings.count} precision={settings.speed} {...props} />;
    case 'combined':
      return (
        <group>
          <ConveyorBeltParticles beltCount={Math.max(1, settings.count - 1)} speed={settings.speed} />
          <FactorySteam steamCount={Math.max(1, Math.floor(settings.count / 2))} density={settings.density * 0.7} />
          <WeldingSparks sparkCount={Math.max(1, Math.floor(settings.count / 2))} intensity={settings.density * 0.8} />
        </group>
      );
    default:
      return <ConveyorBeltParticles beltCount={settings.count} speed={settings.speed} {...props} />;
  }
});

export default IndustrialParticleSystem;
export { ConveyorBeltParticles, WeldingSparks, FactorySteam, AssemblyLineDots, INDUSTRIAL_COLORS };
