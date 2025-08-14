import React, { Suspense, useRef, useEffect, useState, memo, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment } from '@react-three/drei';
import * as THREE from 'three';
import { use3DMousePosition, useMouseLighting } from '../../utils/mouseTracking';

// Loading fallback component
const Loader = memo(() => (
  <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-secondary-900 to-secondary-800">
    <div className="loading-dots">
      <div></div>
      <div></div>
      <div></div>
      <div></div>
    </div>
  </div>
));

// Viewport intersection hook
const useIntersectionObserver = (options = {}) => {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const elementRef = useRef();
  
  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;
    
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsIntersecting(entry.isIntersecting);
      },
      {
        threshold: options.threshold || 0.1,
        rootMargin: options.rootMargin || '100px',
        ...options
      }
    );
    
    observer.observe(element);
    
    return () => observer.disconnect();
  }, [options.threshold, options.rootMargin]);
  
  return { elementRef, isIntersecting };
};

// Interactive Camera Component
const InteractiveCamera = memo(({ 
  position = [0, 0, 5], 
  enableMouseControl = false,
  mouseInfluence = 0.5 
}) => {
  const cameraRef = useRef();
  const mousePos = use3DMousePosition({ parallaxStrength: mouseInfluence });
  
  useFrame(() => {
    if (cameraRef.current && enableMouseControl) {
      // Smooth camera movement based on mouse position
      const targetX = position[0] + mousePos.cameraOffset.x;
      const targetY = position[1] + mousePos.cameraOffset.y;
      const targetZ = position[2] + mousePos.cameraOffset.z;
      
      cameraRef.current.position.lerp(
        new THREE.Vector3(targetX, targetY, targetZ), 
        0.05
      );
      
      // Subtle camera rotation based on mouse
      cameraRef.current.rotation.x = mousePos.rotation.x * 0.1;
      cameraRef.current.rotation.y = mousePos.rotation.y * 0.1;
    }
  });
  
  return (
    <PerspectiveCamera
      ref={cameraRef}
      makeDefault
      position={position}
      fov={75}
      near={0.1}
      far={1000}
    />
  );
});

// Dynamic Lighting Component
const DynamicLighting = memo(({ 
  ambientIntensity = 0.6,
  directionalIntensity = 1,
  enableMouseLighting = false,
  enableShadows = true
}) => {
  const mouseLighting = useMouseLighting({
    intensity: 0.8,
    distance: 15,
    color: '#ff6b35'
  });
  
  const spotlightRef = useRef();
  
  useFrame(() => {
    if (spotlightRef.current && enableMouseLighting) {
      spotlightRef.current.position.set(...mouseLighting.spotlight.position);
      spotlightRef.current.target.position.set(...mouseLighting.spotlight.target);
      spotlightRef.current.target.updateMatrixWorld();
    }
  });
  
  return (
    <>
      {/* Ambient lighting */}
      <ambientLight intensity={ambientIntensity} />
      
      {/* Main directional light */}
      <directionalLight
        position={[10, 10, 5]}
        intensity={directionalIntensity}
        castShadow={enableShadows}
        shadow-mapSize-width={enableShadows ? 2048 : 512}
        shadow-mapSize-height={enableShadows ? 2048 : 512}
        shadow-camera-far={50}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
        shadow-bias={-0.0001}
      />
      
      {/* Mouse-controlled spotlight */}
      {enableMouseLighting && (
        <>
          <spotLight
            ref={spotlightRef}
            position={mouseLighting.spotlight.position}
            intensity={mouseLighting.intensity}
            angle={mouseLighting.spotlight.angle}
            penumbra={mouseLighting.spotlight.penumbra}
            distance={mouseLighting.distance}
            color={mouseLighting.color}
            castShadow={enableShadows}
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
          />
          
          {/* Additional point light at mouse position */}
          <pointLight
            position={mouseLighting.position}
            intensity={mouseLighting.intensity * 0.5}
            distance={mouseLighting.distance * 0.7}
            color={mouseLighting.color}
            decay={2}
          />
        </>
      )}
    </>
  );
});

// Main Scene3D component with viewport-based rendering and mouse interactions
const Scene3D = memo(({ 
  children, 
  className = "", 
  enableControls = false,
  enableMouseCamera = false,
  enableMouseLighting = false,
  cameraPosition = [0, 0, 5],
  ambientLightIntensity = 0.6,
  directionalLightIntensity = 1,
  enableShadows = true,
  backgroundColor = null,
  renderOnlyWhenVisible = true,
  mouseInfluence = 0.5
}) => {
  const { elementRef, isIntersecting } = useIntersectionObserver({
    threshold: 0.1,
    rootMargin: '100px'
  });
  
  // Fixed high-quality settings
  const settings = useMemo(() => ({
    pixelRatio: Math.min(window.devicePixelRatio, 2),
    antialias: true,
    shadows: true,
    enablePostProcessing: true,
    powerPreference: 'high-performance'
  }), []);
  
  // Only render when visible (performance optimization)
  const shouldRender = !renderOnlyWhenVisible || isIntersecting;
  
  return (
    <div ref={elementRef} className={`relative w-full h-full ${className}`}>
      {shouldRender ? (
        <Canvas
          dpr={settings.pixelRatio}
          frameloop={isIntersecting ? 'always' : 'demand'}
          gl={{
            antialias: settings.antialias,
            alpha: true,
            powerPreference: settings.powerPreference,
            stencil: false,
            depth: true,
            preserveDrawingBuffer: false
          }}
          shadows={settings.shadows && enableShadows}
          onCreated={({ gl, scene }) => {
            gl.toneMapping = THREE.ACESFilmicToneMapping;
            gl.toneMappingExposure = 1;
            gl.outputColorSpace = THREE.SRGBColorSpace;
            
            // High-quality settings
            gl.setPixelRatio(settings.pixelRatio);
            gl.setClearColor(backgroundColor || '#000000', backgroundColor ? 1 : 0);
            
            if (backgroundColor) {
              scene.background = new THREE.Color(backgroundColor);
            }
          }}
        >
          <Suspense fallback={null}>
            {/* Interactive Camera */}
            <InteractiveCamera 
              position={cameraPosition}
              enableMouseControl={enableMouseCamera}
              mouseInfluence={mouseInfluence}
            />
            
            {/* Dynamic Lighting System */}
            <DynamicLighting
              ambientIntensity={ambientLightIntensity}
              directionalIntensity={directionalLightIntensity}
              enableMouseLighting={enableMouseLighting}
              enableShadows={settings.shadows && enableShadows}
            />
            
            {/* Environment for high-quality rendering */}
            {settings.enablePostProcessing && (
              <Environment preset="city" />
            )}
            
            {/* Controls */}
            {enableControls && (
              <OrbitControls
                enablePan={false}
                enableZoom={false}
                enableRotate={true}
                autoRotate={false}
                maxPolarAngle={Math.PI / 2}
                minPolarAngle={Math.PI / 2}
                enableDamping={true}
                dampingFactor={0.05}
              />
            )}
            
            {/* Children components */}
            {children}
          </Suspense>
        </Canvas>
      ) : (
        // Placeholder when not visible
        <div className="w-full h-full bg-gray-100 animate-pulse" />
      )}
    </div>
  );
});

export default Scene3D;
