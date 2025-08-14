import React, { useRef, useEffect, useState, useMemo, useCallback, memo } from 'react';
import { motion } from 'framer-motion';
import * as THREE from 'three';

// Standard scroll trigger hook
const useScrollTrigger = (threshold = 0.1) => {
  const [scrollY, setScrollY] = useState(0);
  const [scrollDirection, setScrollDirection] = useState('down');
  const [isVisible, setIsVisible] = useState(false);
  const lastScrollY = useRef(0);
  
  const handleScroll = useCallback(() => {
    const currentScrollY = window.scrollY;
    const direction = currentScrollY > lastScrollY.current ? 'down' : 'up';
    
    setScrollY(currentScrollY);
    setScrollDirection(direction);
    setIsVisible(currentScrollY > threshold * window.innerHeight);
    
    lastScrollY.current = currentScrollY;
  }, [threshold]);
  
  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);
  
  return { scrollY, scrollDirection, isVisible };
};

// Viewport intersection hook
const useIntersectionObserver = (options = {}) => {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const [hasIntersected, setHasIntersected] = useState(false);
  const elementRef = useRef();
  
  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;
    
    const observer = new IntersectionObserver(
      ([entry]) => {
        const isVisible = entry.isIntersecting;
        setIsIntersecting(isVisible);
        if (isVisible && !hasIntersected) {
          setHasIntersected(true);
        }
      },
      {
        threshold: options.threshold || 0.1,
        rootMargin: options.rootMargin || '50px',
        ...options
      }
    );
    
    observer.observe(element);
    
    return () => observer.disconnect();
  }, [hasIntersected, options.threshold, options.rootMargin]);
  
  return { elementRef, isIntersecting, hasIntersected };
};

// Scroll-triggered element with high-quality animations
const ScrollSlideElement = memo(({ 
  children, 
  direction = 'left', 
  distance = 100, 
  triggerPoint = 0.5,
  duration = 1,
  delay = 0
}) => {
  const [isTriggered, setIsTriggered] = useState(false);
  const { elementRef, isIntersecting, hasIntersected } = useIntersectionObserver({
    threshold: triggerPoint,
    rootMargin: '50px'
  });
  
  // Memoize direction vectors
  const directions = useMemo(() => ({
    left: { x: -distance, y: 0 },
    right: { x: distance, y: 0 },
    up: { x: 0, y: -distance },
    down: { x: 0, y: distance },
    diagonalUpLeft: { x: -distance, y: -distance },
    diagonalUpRight: { x: distance, y: -distance },
    diagonalDownLeft: { x: -distance, y: distance },
    diagonalDownRight: { x: distance, y: distance }
  }), [distance]);
  
  const startPosition = directions[direction] || directions.left;
  
  // Trigger animation when intersecting
  useEffect(() => {
    if (isIntersecting && !isTriggered) {
      const timeout = setTimeout(() => setIsTriggered(true), delay * 1000);
      return () => clearTimeout(timeout);
    }
  }, [isIntersecting, isTriggered, delay]);
  
  // High-quality animation settings
  const animationSettings = useMemo(() => ({
    duration,
    ease: [0.25, 0.46, 0.45, 0.94],
    reduce3D: false
  }), [duration]);
  
  return (
    <div ref={elementRef}>
      <motion.div
        initial={{ 
          x: startPosition.x, 
          y: startPosition.y, 
          opacity: 0,
          scale: 0.8,
          rotateX: direction.includes('Up') ? -10 : direction.includes('Down') ? 10 : 0,
          rotateY: direction.includes('Left') ? -10 : direction.includes('Right') ? 10 : 0
        }}
        animate={isTriggered ? { 
          x: 0, 
          y: 0, 
          opacity: 1,
          scale: 1,
          rotateX: 0,
          rotateY: 0
        } : {}}
        transition={{ 
          duration: animationSettings.duration,
          ease: animationSettings.ease,
          type: "spring",
          stiffness: 100,
          damping: 15
        }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {children}
      </motion.div>
    </div>
  );
});

// High-quality 3D Components
const FloatingShape3D = memo(({ position = [0, 0, 0], color = '#f97316' }) => {
  const meshRef = useRef();
  
  // This will only work inside Canvas
  const useFrame = () => {
    try {
      const { useFrame: r3fUseFrame } = require('@react-three/fiber');
      return r3fUseFrame;
    } catch {
      return () => {}; // Fallback if not in Canvas
    }
  };
  
  const frameHook = useFrame();
  
  frameHook((state) => {
    if (!meshRef.current) return;
    
    const time = state.clock.elapsedTime;
    const intensity = 0.5;
    
    meshRef.current.position.y = position[1] + Math.sin(time * 2) * intensity;
    meshRef.current.rotation.x = time * 0.5;
    meshRef.current.rotation.y = time * 0.3;
  });
  
  return (
    <mesh ref={meshRef} position={position}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color={color} metalness={0.8} roughness={0.2} />
    </mesh>
  );
});

// High-quality Parallax 3D background layers
const Parallax3DLayers = memo(({ layers = 3 }) => {
  const layerRefs = useRef([]);
  
  const handleScroll = useCallback((scrollY) => {
    // Store scroll position for use in frame loop
    if (layerRefs.current.scrollY !== undefined) {
      layerRefs.current.scrollY = scrollY;
    }
  }, []);
  
  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);
  
  const layerData = useMemo(() => {
    return Array.from({ length: layers }, (_, i) => ({
      id: i,
      depth: -(i + 1) * 2,
      speed: (i + 1) * 0.1,
      opacity: 1 - (i * 0.2),
      scale: 1 - (i * 0.1),
      color: new THREE.Color().setHSL(0.08 + i * 0.02, 0.8, 0.6)
    }));
  }, [layers]);
  
  // This will only work inside Canvas
  const useFrame = () => {
    try {
      const { useFrame: r3fUseFrame } = require('@react-three/fiber');
      return r3fUseFrame;
    } catch {
      return () => {}; // Fallback if not in Canvas
    }
  };
  
  const frameHook = useFrame();
  
  frameHook((state) => {
    const time = state.clock.elapsedTime;
    const scrollY = layerRefs.current.scrollY || 0;
    
    layerRefs.current.forEach((layerRef, index) => {
      if (!layerRef?.current) return;
      
      const layer = layerData[index];
      const scrollOffset = scrollY * layer.speed * 0.01;
      
      layerRef.current.position.y = scrollOffset;
      layerRef.current.position.x = Math.sin(time * 0.2 + index) * 0.5;
      layerRef.current.rotation.z = time * 0.1 * (index + 1);
    });
  });
  
  return (
    <group>
      {layerData.map((layer, index) => (
        <group
          key={layer.id}
          ref={(ref) => (layerRefs.current[index] = ref)}
          position={[0, 0, layer.depth]}
          scale={[layer.scale, layer.scale, layer.scale]}
        >
          <mesh position={[-3, 2, 0]}>
            <boxGeometry args={[0.5, 0.5, 0.5]} />
            <meshStandardMaterial
              color={layer.color}
              transparent
              opacity={layer.opacity}
              metalness={0.5}
              roughness={0.5}
            />
          </mesh>
          
          <mesh position={[3, -1, 0]}>
            <sphereGeometry args={[0.3, 16, 16]} />
            <meshStandardMaterial
              color={layer.color}
              transparent
              opacity={layer.opacity}
              metalness={0.7}
              roughness={0.3}
            />
          </mesh>
          
          <mesh position={[0, -3, 0]}>
            <octahedronGeometry args={[0.4]} />
            <meshStandardMaterial
              color={layer.color}
              transparent
              opacity={layer.opacity}
              metalness={0.6}
              roughness={0.4}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
});

// High-quality morphing shape
const ScrollMorphShape = memo(({ 
  shapes = ['sphere', 'box', 'octahedron'], 
  colors = null,
  position = [0, 0, 0],
  size = 1,
  morphSpeed = 2
}) => {
  const meshRef = useRef();
  const materialRef = useRef();
  
  const handleScroll = useCallback((scrollY) => {
    if (meshRef.current) {
      meshRef.current.userData.scrollY = scrollY;
    }
  }, []);
  
  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);
  
  const defaultColors = useMemo(() => [
    new THREE.Color(0.976, 0.451, 0.086),
    new THREE.Color(0.251, 0.318, 0.427),
    new THREE.Color(0.918, 0.345, 0.047),
  ], []);
  
  const colorPalette = colors || defaultColors;
  
  const geometries = useMemo(() => {
    const segments = 32;
    return {
      sphere: new THREE.SphereGeometry(size, segments, segments),
      box: new THREE.BoxGeometry(size, size, size),
      octahedron: new THREE.OctahedronGeometry(size),
      torus: new THREE.TorusGeometry(size * 0.7, size * 0.3, 8, segments),
      cone: new THREE.ConeGeometry(size, size * 1.5, segments)
    };
  }, [size]);
  
  // Cleanup geometries on unmount
  useEffect(() => {
    return () => {
      Object.values(geometries).forEach(geometry => geometry.dispose());
    };
  }, [geometries]);
  
  // This will only work inside Canvas
  const useFrame = () => {
    try {
      const { useFrame: r3fUseFrame } = require('@react-three/fiber');
      return r3fUseFrame;
    } catch {
      return () => {}; // Fallback if not in Canvas
    }
  };
  
  const frameHook = useFrame();
  
  frameHook((state) => {
    if (!meshRef.current || !materialRef.current) return;
    
    const time = state.clock.elapsedTime;
    const scrollY = meshRef.current.userData.scrollY || 0;
    const scrollProgress = Math.min(scrollY / (window.innerHeight * 2), 1);
    
    const shapeIndex = Math.floor(scrollProgress * shapes.length) % shapes.length;
    const nextShapeIndex = (shapeIndex + 1) % shapes.length;
    const morphProgress = (scrollProgress * shapes.length) % 1;
    
    const currentShape = shapes[shapeIndex];
    if (geometries[currentShape]) {
      meshRef.current.geometry = geometries[currentShape];
    }
    
    const currentColor = colorPalette[shapeIndex % colorPalette.length];
    const nextColor = colorPalette[nextShapeIndex % colorPalette.length];
    
    materialRef.current.color.lerpColors(currentColor, nextColor, morphProgress);
    
    meshRef.current.rotation.x = scrollProgress * Math.PI * 2;
    meshRef.current.rotation.y = time * 0.5;
    
    const scale = 1 + Math.sin(time * morphSpeed) * 0.1;
    meshRef.current.scale.setScalar(scale);
  });
  
  return (
    <mesh ref={meshRef} position={position}>
      <sphereGeometry args={[size, 32, 32]} />
      <meshStandardMaterial
        ref={materialRef}
        color={colorPalette[0]}
        metalness={0.8}
        roughness={0.2}
        transparent
        opacity={0.9}
      />
    </mesh>
  );
});

// Main ScrollTriggered3D component
const ScrollTriggered3D = ({ 
  type = 'slide',
  children,
  ...props 
}) => {
  switch (type) {
    case 'slide':
      return <ScrollSlideElement {...props}>{children}</ScrollSlideElement>;
    case 'morph':
      return <ScrollMorphShape {...props} />;
    case 'parallax':
      return <Parallax3DLayers {...props} />;
    default:
      return <ScrollSlideElement {...props}>{children}</ScrollSlideElement>;
  }
};

export default ScrollTriggered3D;
export { ScrollSlideElement, ScrollMorphShape, Parallax3DLayers, useScrollTrigger, FloatingShape3D };
