import React, { useRef, useMemo, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useMousePosition, use3DMousePosition } from '../../utils/mouseTracking';
import { INDUSTRIAL_COLORS } from './IndustrialParticleSystem';

// Mouse Trail Particles - Follow mouse cursor with industrial theme
const MouseTrailParticles = ({ 
  trailLength = 50, 
  particleSize = 0.08, 
  fadeSpeed = 0.95,
  color = INDUSTRIAL_COLORS.industrialOrange 
}) => {
  const particlesRef = useRef();
  const trailPositions = useRef([]);
  const mousePos = use3DMousePosition({ parallaxStrength: 1 });
  
  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(trailLength * 3);
    const colors = new Float32Array(trailLength * 3);
    const sizes = new Float32Array(trailLength);
    
    for (let i = 0; i < trailLength; i++) {
      // Initialize positions
      positions[i * 3] = 0;
      positions[i * 3 + 1] = 0;
      positions[i * 3 + 2] = 0;
      
      // Initialize colors with fade
      const alpha = i / trailLength;
      colors[i * 3] = color.r * alpha;
      colors[i * 3 + 1] = color.g * alpha;
      colors[i * 3 + 2] = color.b * alpha;
      
      // Initialize sizes with fade
      sizes[i] = particleSize * alpha;
    }
    
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    
    return geo;
  }, [trailLength, particleSize, color]);
  
  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        time: { value: 0 }
      },
      vertexShader: `
        attribute float size;
        attribute vec3 color;
        varying vec3 vColor;
        varying float vAlpha;
        uniform float time;
        
        void main() {
          vColor = color;
          vAlpha = size / ${particleSize.toFixed(2)};
          
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = size * (300.0 / -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        varying vec3 vColor;
        varying float vAlpha;
        uniform float time;
        
        void main() {
          float distanceToCenter = distance(gl_PointCoord, vec2(0.5));
          float alpha = 1.0 - smoothstep(0.0, 0.5, distanceToCenter);
          alpha *= vAlpha;
          
          // Add sparkle effect
          float sparkle = sin(time * 10.0 + gl_FragCoord.x * 0.1) * 0.5 + 0.5;
          alpha *= (0.7 + sparkle * 0.3);
          
          gl_FragColor = vec4(vColor, alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
  }, [particleSize]);
  
  useFrame((state) => {
    if (!particlesRef.current) return;
    
    const time = state.clock.elapsedTime;
    material.uniforms.time.value = time;
    
    // Add current mouse position to trail
    trailPositions.current.unshift({
      x: mousePos.x * 5,
      y: mousePos.y * 5,
      z: 2 + Math.sin(time * 2) * 0.5
    });
    
    // Limit trail length
    if (trailPositions.current.length > trailLength) {
      trailPositions.current.pop();
    }
    
    // Update particle positions
    const positions = particlesRef.current.geometry.attributes.position.array;
    const colors = particlesRef.current.geometry.attributes.color.array;
    const sizes = particlesRef.current.geometry.attributes.size.array;
    
    for (let i = 0; i < Math.min(trailPositions.current.length, trailLength); i++) {
      const pos = trailPositions.current[i];
      const alpha = (trailLength - i) / trailLength;
      
      positions[i * 3] = pos.x;
      positions[i * 3 + 1] = pos.y;
      positions[i * 3 + 2] = pos.z;
      
      // Update colors with fade
      colors[i * 3] = color.r * alpha;
      colors[i * 3 + 1] = color.g * alpha;
      colors[i * 3 + 2] = color.b * alpha;
      
      // Update sizes with fade
      sizes[i] = particleSize * alpha;
    }
    
    particlesRef.current.geometry.attributes.position.needsUpdate = true;
    particlesRef.current.geometry.attributes.color.needsUpdate = true;
    particlesRef.current.geometry.attributes.size.needsUpdate = true;
  });
  
  return (
    <points ref={particlesRef} geometry={geometry} material={material} />
  );
};

// Cursor-Following Particle Stream
const CursorParticleStream = ({ 
  particleCount = 100, 
  streamRadius = 2, 
  flowSpeed = 1,
  color = INDUSTRIAL_COLORS.metallicBlue 
}) => {
  const particlesRef = useRef();
  const mousePos = use3DMousePosition({ parallaxStrength: 0.8 });
  
  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const phases = new Float32Array(particleCount);
    
    for (let i = 0; i < particleCount; i++) {
      // Initialize in spiral pattern
      const angle = (i / particleCount) * Math.PI * 4;
      const radius = (i / particleCount) * streamRadius;
      
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = Math.sin(angle) * radius;
      positions[i * 3 + 2] = (i / particleCount) * 4 - 2;
      
      // Color variation
      const intensity = 0.7 + Math.random() * 0.3;
      colors[i * 3] = color.r * intensity;
      colors[i * 3 + 1] = color.g * intensity;
      colors[i * 3 + 2] = color.b * intensity;
      
      // Phase for animation
      phases[i] = Math.random() * Math.PI * 2;
    }
    
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.setAttribute('phase', new THREE.BufferAttribute(phases, 1));
    
    return geo;
  }, [particleCount, streamRadius, color]);
  
  const material = useMemo(() => {
    return new THREE.PointsMaterial({
      size: 0.1,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      sizeAttenuation: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
  }, []);
  
  useFrame((state) => {
    if (!particlesRef.current) return;
    
    const time = state.clock.elapsedTime;
    const positions = particlesRef.current.geometry.attributes.position.array;
    const phases = particlesRef.current.geometry.attributes.phase.array;
    
    // Target position (mouse position)
    const targetX = mousePos.x * 4;
    const targetY = mousePos.y * 4;
    const targetZ = 1;
    
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const phase = phases[i];
      
      // Spiral motion towards mouse
      const angle = time * flowSpeed + phase + (i / particleCount) * Math.PI * 2;
      const radius = streamRadius * (1 - i / particleCount) * 0.5;
      
      // Interpolate towards mouse position
      const lerpFactor = 0.02;
      const spiralX = targetX + Math.cos(angle) * radius;
      const spiralY = targetY + Math.sin(angle) * radius;
      const spiralZ = targetZ + Math.sin(time + phase) * 0.5;
      
      positions[i3] += (spiralX - positions[i3]) * lerpFactor;
      positions[i3 + 1] += (spiralY - positions[i3 + 1]) * lerpFactor;
      positions[i3 + 2] += (spiralZ - positions[i3 + 2]) * lerpFactor;
    }
    
    particlesRef.current.geometry.attributes.position.needsUpdate = true;
  });
  
  return (
    <points ref={particlesRef} geometry={geometry} material={material} />
  );
};

// Mouse-Triggered Welding Sparks
const MouseTriggeredSparks = ({ 
  maxSparks = 200, 
  triggerDistance = 3,
  sparkLifetime = 2,
  intensity = 1 
}) => {
  const sparksRef = useRef();
  const [activeSparks, setActiveSparks] = useState([]);
  const mousePos = use3DMousePosition({ parallaxStrength: 1 });
  const lastMousePos = useRef({ x: 0, y: 0 });
  
  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(maxSparks * 3);
    const colors = new Float32Array(maxSparks * 3);
    const velocities = new Float32Array(maxSparks * 3);
    const lifetimes = new Float32Array(maxSparks);
    
    // Initialize all particles as inactive
    for (let i = 0; i < maxSparks; i++) {
      positions[i * 3] = 0;
      positions[i * 3 + 1] = 0;
      positions[i * 3 + 2] = 0;
      
      colors[i * 3] = 0;
      colors[i * 3 + 1] = 0;
      colors[i * 3 + 2] = 0;
      
      velocities[i * 3] = 0;
      velocities[i * 3 + 1] = 0;
      velocities[i * 3 + 2] = 0;
      
      lifetimes[i] = 0;
    }
    
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.setAttribute('velocity', new THREE.BufferAttribute(velocities, 3));
    geo.setAttribute('lifetime', new THREE.BufferAttribute(lifetimes, 1));
    
    return geo;
  }, [maxSparks]);
  
  const material = useMemo(() => {
    return new THREE.PointsMaterial({
      size: 0.05,
      vertexColors: true,
      transparent: true,
      opacity: 1,
      sizeAttenuation: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
  }, []);
  
  useFrame((state, delta) => {
    if (!sparksRef.current) return;
    
    const time = state.clock.elapsedTime;
    
    // Check for mouse movement to trigger sparks
    const mouseSpeed = Math.sqrt(
      Math.pow(mousePos.x - lastMousePos.current.x, 2) + 
      Math.pow(mousePos.y - lastMousePos.current.y, 2)
    );
    
    const shouldTrigger = mouseSpeed > 0.1;
    
    if (shouldTrigger) {
      // Find inactive particles and activate them
      const positions = sparksRef.current.geometry.attributes.position.array;
      const colors = sparksRef.current.geometry.attributes.color.array;
      const velocities = sparksRef.current.geometry.attributes.velocity.array;
      const lifetimes = sparksRef.current.geometry.attributes.lifetime.array;
      
      for (let i = 0; i < Math.min(10, maxSparks); i++) {
        if (lifetimes[i] <= 0) {
          // Activate spark at mouse position
          positions[i * 3] = mousePos.x * 4;
          positions[i * 3 + 1] = mousePos.y * 4;
          positions[i * 3 + 2] = 1 + Math.random() * 2;
          
          // Random velocity
          const angle = Math.random() * Math.PI * 2;
          const speed = (2 + Math.random() * 3) * intensity;
          velocities[i * 3] = Math.cos(angle) * speed;
          velocities[i * 3 + 1] = Math.sin(angle) * speed;
          velocities[i * 3 + 2] = (Math.random() - 0.5) * speed;
          
          // Bright spark colors
          const sparkColor = Math.random() > 0.5 ? INDUSTRIAL_COLORS.sparkWhite : INDUSTRIAL_COLORS.industrialOrange;
          colors[i * 3] = sparkColor.r;
          colors[i * 3 + 1] = sparkColor.g;
          colors[i * 3 + 2] = sparkColor.b;
          
          // Set lifetime
          lifetimes[i] = sparkLifetime;
          
          break;
        }
      }
    }
    
    // Update all active sparks
    const positions = sparksRef.current.geometry.attributes.position.array;
    const colors = sparksRef.current.geometry.attributes.color.array;
    const velocities = sparksRef.current.geometry.attributes.velocity.array;
    const lifetimes = sparksRef.current.geometry.attributes.lifetime.array;
    
    for (let i = 0; i < maxSparks; i++) {
      if (lifetimes[i] > 0) {
        const i3 = i * 3;
        
        // Update position
        positions[i3] += velocities[i3] * delta;
        positions[i3 + 1] += velocities[i3 + 1] * delta;
        positions[i3 + 2] += velocities[i3 + 2] * delta;
        
        // Apply gravity
        velocities[i3 + 1] -= 9.8 * delta;
        
        // Fade out
        const alpha = lifetimes[i] / sparkLifetime;
        colors[i3] *= alpha;
        colors[i3 + 1] *= alpha;
        colors[i3 + 2] *= alpha;
        
        // Decrease lifetime
        lifetimes[i] -= delta;
        
        if (lifetimes[i] <= 0) {
          // Deactivate particle
          colors[i3] = 0;
          colors[i3 + 1] = 0;
          colors[i3 + 2] = 0;
        }
      }
    }
    
    sparksRef.current.geometry.attributes.position.needsUpdate = true;
    sparksRef.current.geometry.attributes.color.needsUpdate = true;
    sparksRef.current.geometry.attributes.velocity.needsUpdate = true;
    sparksRef.current.geometry.attributes.lifetime.needsUpdate = true;
    
    lastMousePos.current = { x: mousePos.x, y: mousePos.y };
  });
  
  return (
    <points ref={sparksRef} geometry={geometry} material={material} />
  );
};

// Interactive Steam that follows mouse
const InteractiveSteam = ({ 
  steamCount = 3, 
  particlesPerStream = 40,
  followStrength = 0.3 
}) => {
  const steamRef = useRef();
  const mousePos = use3DMousePosition({ parallaxStrength: 0.5 });
  
  const steamStreams = useMemo(() => {
    const streams = [];
    
    for (let s = 0; s < steamCount; s++) {
      const stream = {
        id: s,
        particles: particlesPerStream,
        basePosition: [(s - steamCount/2) * 3, -4, -1 - s * 0.5],
        speed: 0.5 + Math.random() * 0.5
      };
      streams.push(stream);
    }
    
    return streams;
  }, [steamCount, particlesPerStream]);
  
  const geometry = useMemo(() => {
    const totalParticles = steamCount * particlesPerStream;
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(totalParticles * 3);
    const colors = new Float32Array(totalParticles * 3);
    const phases = new Float32Array(totalParticles);
    const streamIds = new Float32Array(totalParticles);
    
    let index = 0;
    steamStreams.forEach((stream, streamIndex) => {
      for (let i = 0; i < stream.particles; i++) {
        const i3 = index * 3;
        
        positions[i3] = stream.basePosition[0];
        positions[i3 + 1] = stream.basePosition[1];
        positions[i3 + 2] = stream.basePosition[2];
        
        colors[i3] = INDUSTRIAL_COLORS.steelGray.r;
        colors[i3 + 1] = INDUSTRIAL_COLORS.steelGray.g;
        colors[i3 + 2] = INDUSTRIAL_COLORS.steelGray.b;
        
        phases[index] = Math.random() * Math.PI * 2;
        streamIds[index] = streamIndex;
        
        index++;
      }
    });
    
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.setAttribute('phase', new THREE.BufferAttribute(phases, 1));
    geo.setAttribute('streamId', new THREE.BufferAttribute(streamIds, 1));
    
    return geo;
  }, [steamStreams]);
  
  const material = useMemo(() => {
    return new THREE.PointsMaterial({
      size: 0.12,
      vertexColors: true,
      transparent: true,
      opacity: 0.6,
      sizeAttenuation: true,
      depthWrite: false
    });
  }, []);
  
  useFrame((state) => {
    if (!steamRef.current) return;
    
    const time = state.clock.elapsedTime;
    const positions = steamRef.current.geometry.attributes.position.array;
    const colors = steamRef.current.geometry.attributes.color.array;
    const phases = steamRef.current.geometry.attributes.phase.array;
    const streamIds = steamRef.current.geometry.attributes.streamId.array;
    
    let index = 0;
    steamStreams.forEach((stream) => {
      for (let i = 0; i < stream.particles; i++) {
        const i3 = index * 3;
        const phase = phases[index];
        const lifecycle = (time * stream.speed + i * 0.2) % 8;
        
        // Base steam movement
        const baseX = stream.basePosition[0] + Math.sin(time + phase) * lifecycle * 0.1;
        const baseY = stream.basePosition[1] + lifecycle;
        const baseZ = stream.basePosition[2] + Math.cos(time * 0.5 + phase) * 0.3;
        
        // Mouse influence
        const mouseInfluenceX = mousePos.x * followStrength * (lifecycle / 8);
        const mouseInfluenceY = mousePos.y * followStrength * (lifecycle / 8);
        
        positions[i3] = baseX + mouseInfluenceX;
        positions[i3 + 1] = baseY + mouseInfluenceY;
        positions[i3 + 2] = baseZ;
        
        // Fade out as steam rises
        const opacity = Math.max(0, 1 - lifecycle / 8);
        const steamColor = INDUSTRIAL_COLORS.steelGray;
        colors[i3] = steamColor.r * opacity;
        colors[i3 + 1] = steamColor.g * opacity;
        colors[i3 + 2] = steamColor.b * opacity;
        
        index++;
      }
    });
    
    steamRef.current.geometry.attributes.position.needsUpdate = true;
    steamRef.current.geometry.attributes.color.needsUpdate = true;
  });
  
  return (
    <points ref={steamRef} geometry={geometry} material={material} />
  );
};

// Main Interactive Particle System
const InteractiveParticleSystem = ({ 
  type = 'trail', 
  intensity = 'medium',
  mouseInfluence = 1,
  ...props 
}) => {
  const settings = useMemo(() => {
    const baseSettings = {
      low: { count: 30, size: 0.06, speed: 0.8 },
      medium: { count: 50, size: 0.08, speed: 1 },
      high: { count: 80, size: 0.1, speed: 1.2 }
    };
    
    return baseSettings[intensity] || baseSettings.medium;
  }, [intensity]);
  
  switch (type) {
    case 'trail':
      return (
        <MouseTrailParticles 
          trailLength={settings.count} 
          particleSize={settings.size}
          {...props} 
        />
      );
    case 'stream':
      return (
        <CursorParticleStream 
          particleCount={settings.count * 2} 
          flowSpeed={settings.speed}
          {...props} 
        />
      );
    case 'sparks':
      return (
        <MouseTriggeredSparks 
          maxSparks={settings.count * 4} 
          intensity={mouseInfluence}
          {...props} 
        />
      );
    case 'steam':
      return (
        <InteractiveSteam 
          steamCount={Math.max(2, Math.floor(settings.count / 15))}
          particlesPerStream={settings.count}
          followStrength={0.3 * mouseInfluence}
          {...props} 
        />
      );
    case 'combined':
      return (
        <group>
          <MouseTrailParticles 
            trailLength={Math.floor(settings.count * 0.6)} 
            particleSize={settings.size * 0.8}
          />
          <CursorParticleStream 
            particleCount={Math.floor(settings.count * 1.2)} 
            flowSpeed={settings.speed}
          />
          <MouseTriggeredSparks 
            maxSparks={Math.floor(settings.count * 2)} 
            intensity={mouseInfluence * 0.8}
          />
        </group>
      );
    default:
      return (
        <MouseTrailParticles 
          trailLength={settings.count} 
          particleSize={settings.size}
          {...props} 
        />
      );
  }
};

export default InteractiveParticleSystem;
export { 
  MouseTrailParticles, 
  CursorParticleStream, 
  MouseTriggeredSparks, 
  InteractiveSteam 
};
