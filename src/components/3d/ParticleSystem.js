import React, { useRef, useMemo, memo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Simple optimized particle system to avoid buffer attribute issues
const SimpleParticles = memo(({ count = 100, type = 'static' }) => {
  const meshRef = useRef();
  
  // Fixed particle count for high quality
  const particleCount = useMemo(() => {
    return Math.min(count, 100);
  }, [count]);
  
  // Create geometry with fixed buffer size
  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      
      // Random positions
      positions[i3] = (Math.random() - 0.5) * 10;
      positions[i3 + 1] = (Math.random() - 0.5) * 10;
      positions[i3 + 2] = (Math.random() - 0.5) * 10;
      
      // Orange color variations
      colors[i3] = 0.976 + Math.random() * 0.024;
      colors[i3 + 1] = 0.451 + Math.random() * 0.2;
      colors[i3 + 2] = 0.086 + Math.random() * 0.1;
    }
    
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    
    return geo;
  }, [particleCount]);
  
  // Create material
  const material = useMemo(() => {
    return new THREE.PointsMaterial({
      size: 0.05,
      vertexColors: true,
      transparent: true,
      opacity: 0.6,
      sizeAttenuation: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
  }, []);
  
  useFrame((state) => {
    if (!meshRef.current) return;
    
    const time = state.clock.elapsedTime;
    const positions = meshRef.current.geometry.attributes.position.array;
    const animationIntensity = 0.5;
    
    // Simple floating animation without buffer resizing
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      
      if (type === 'floating') {
        positions[i3 + 1] += Math.sin(time + i * 0.1) * 0.01 * animationIntensity;
        positions[i3] += Math.cos(time + i * 0.05) * 0.005 * animationIntensity;
      }
    }
    
    meshRef.current.geometry.attributes.position.needsUpdate = true;
  });
  
  return (
    <points ref={meshRef} geometry={geometry} material={material} />
  );
});

// High-quality stream particles
const StreamParticles = memo(({ streamCount = 3 }) => {
  const groupRef = useRef();
  
  const streams = useMemo(() => {
    const count = Math.min(streamCount, 3);
    const particlesPerStream = 25;
    
    return Array.from({ length: count }, (_, index) => ({
      id: index,
      particles: particlesPerStream,
      direction: index % 2 === 0 ? 1 : -1,
      offset: index * 2
    }));
  }, [streamCount]);
  
  useFrame((state) => {
    if (!groupRef.current) return;
    
    const time = state.clock.elapsedTime;
    const animationSpeed = 1;
    
    groupRef.current.children.forEach((child, index) => {
      if (child.geometry) {
        const positions = child.geometry.attributes.position.array;
        const stream = streams[index];
        
        for (let i = 0; i < stream.particles; i++) {
          const i3 = i * 3;
          const progress = (time * animationSpeed + i * 0.2) % 4 - 2;
          
          positions[i3] = progress * stream.direction;
          positions[i3 + 1] = Math.sin(time + i * 0.1) * 0.5;
          positions[i3 + 2] = stream.offset;
        }
        
        child.geometry.attributes.position.needsUpdate = true;
      }
    });
  });
  
  return (
    <group ref={groupRef}>
      {streams.map((stream) => {
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(stream.particles * 3);
        const colors = new Float32Array(stream.particles * 3);
        
        for (let i = 0; i < stream.particles; i++) {
          const i3 = i * 3;
          positions[i3] = 0;
          positions[i3 + 1] = 0;
          positions[i3 + 2] = stream.offset;
          
          colors[i3] = 0.976;
          colors[i3 + 1] = 0.451;
          colors[i3 + 2] = 0.086;
        }
        
        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
        
        const material = new THREE.PointsMaterial({
          size: 0.03,
          vertexColors: true,
          transparent: true,
          opacity: 0.7,
          sizeAttenuation: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending
        });
        
        return <points key={stream.id} geometry={geometry} material={material} />;
      })}
    </group>
  );
});

// Main ParticleSystem component with high-quality settings
const ParticleSystem = memo(({ 
  type = 'streams', 
  intensity = 'medium',
  ...props 
}) => {
  const settings = useMemo(() => {
    const baseSettings = {
      low: { particles: 50, streams: 2 },
      medium: { particles: 75, streams: 3 },
      high: { particles: 100, streams: 3 }
    };
    
    return baseSettings[intensity] || baseSettings.medium;
  }, [intensity]);
  
  switch (type) {
    case 'streams':
      return <StreamParticles streamCount={settings.streams} {...props} />;
    case 'floating':
      return <SimpleParticles count={settings.particles} type="floating" {...props} />;
    case 'static':
      return <SimpleParticles count={settings.particles} type="static" {...props} />;
    default:
      return <StreamParticles streamCount={settings.streams} {...props} />;
  }
});

export default ParticleSystem;
export { SimpleParticles, StreamParticles };
