import { useState, useEffect, useRef, useCallback } from 'react';

// Global mouse position state
let globalMousePosition = { x: 0, y: 0 };
let globalNormalizedPosition = { x: 0, y: 0 };
let subscribers = new Set();

// Performance-optimized mouse tracking
const updateMousePosition = (event) => {
  const { clientX, clientY } = event;
  const { innerWidth, innerHeight } = window;
  
  globalMousePosition.x = clientX;
  globalMousePosition.y = clientY;
  
  // Normalize to -1 to 1 range for 3D space
  globalNormalizedPosition.x = (clientX / innerWidth) * 2 - 1;
  globalNormalizedPosition.y = -(clientY / innerHeight) * 2 + 1;
  
  // Notify all subscribers
  subscribers.forEach(callback => callback(globalMousePosition, globalNormalizedPosition));
};

// Initialize global mouse tracking
let isInitialized = false;
const initializeMouseTracking = () => {
  if (isInitialized) return;
  
  const handleMouseMove = (event) => {
    requestAnimationFrame(() => updateMousePosition(event));
  };
  
  document.addEventListener('mousemove', handleMouseMove, { passive: true });
  isInitialized = true;
};

// Hook for mouse position tracking
export const useMousePosition = (options = {}) => {
  const {
    normalize = false,
    throttle = 16, // ~60fps
    sensitivity = 1,
    smoothing = 0.1
  } = options;
  
  const [mousePosition, setMousePosition] = useState(
    normalize ? globalNormalizedPosition : globalMousePosition
  );
  
  const smoothedPosition = useRef(mousePosition);
  const lastUpdate = useRef(0);
  
  const updatePosition = useCallback((rawPos, normalizedPos) => {
    const now = Date.now();
    if (now - lastUpdate.current < throttle) return;
    
    const targetPos = normalize ? normalizedPos : rawPos;
    
    if (smoothing > 0) {
      // Apply smoothing
      smoothedPosition.current = {
        x: smoothedPosition.current.x + (targetPos.x - smoothedPosition.current.x) * smoothing,
        y: smoothedPosition.current.y + (targetPos.y - smoothedPosition.current.y) * smoothing
      };
    } else {
      smoothedPosition.current = targetPos;
    }
    
    // Apply sensitivity
    const finalPos = {
      x: smoothedPosition.current.x * sensitivity,
      y: smoothedPosition.current.y * sensitivity
    };
    
    setMousePosition(finalPos);
    lastUpdate.current = now;
  }, [normalize, throttle, sensitivity, smoothing]);
  
  useEffect(() => {
    initializeMouseTracking();
    subscribers.add(updatePosition);
    
    return () => {
      subscribers.delete(updatePosition);
    };
  }, [updatePosition]);
  
  return mousePosition;
};

// Hook for 3D mouse interactions
export const use3DMousePosition = (options = {}) => {
  const {
    depth = 5,
    parallaxStrength = 0.5,
    invertY = true
  } = options;
  
  const mousePos = useMousePosition({ 
    normalize: true, 
    smoothing: 0.1,
    ...options 
  });
  
  return {
    x: mousePos.x * parallaxStrength,
    y: (invertY ? -mousePos.y : mousePos.y) * parallaxStrength,
    z: depth,
    // Additional 3D utilities
    rotation: {
      x: mousePos.y * parallaxStrength * 0.1,
      y: mousePos.x * parallaxStrength * 0.1,
      z: 0
    },
    // Camera offset
    cameraOffset: {
      x: mousePos.x * 2,
      y: mousePos.y * 2,
      z: 0
    }
  };
};

// Hook for hover detection on 3D elements
export const use3DHover = (elementRef, options = {}) => {
  const {
    hoverDistance = 2,
    onHover = () => {},
    onLeave = () => {}
  } = options;
  
  const [isHovered, setIsHovered] = useState(false);
  const mousePos = use3DMousePosition();
  
  useEffect(() => {
    if (!elementRef.current) return;
    
    const element = elementRef.current;
    const elementPos = element.position;
    
    // Calculate distance from mouse to 3D element
    const distance = Math.sqrt(
      Math.pow(mousePos.x - elementPos.x, 2) +
      Math.pow(mousePos.y - elementPos.y, 2)
    );
    
    const wasHovered = isHovered;
    const nowHovered = distance < hoverDistance;
    
    if (nowHovered !== wasHovered) {
      setIsHovered(nowHovered);
      if (nowHovered) {
        onHover();
      } else {
        onLeave();
      }
    }
  }, [mousePos, isHovered, hoverDistance, onHover, onLeave]);
  
  return isHovered;
};

// Utility for mouse-based lighting
export const useMouseLighting = (options = {}) => {
  const {
    intensity = 1,
    distance = 10,
    color = '#ffffff'
  } = options;
  
  const mousePos = use3DMousePosition({ parallaxStrength: 1 });
  
  return {
    position: [mousePos.x * 5, mousePos.y * 5, 5],
    intensity: intensity,
    distance: distance,
    color: color,
    // Additional lighting properties
    spotlight: {
      position: [mousePos.x * 8, mousePos.y * 8, 8],
      target: [mousePos.x * 2, mousePos.y * 2, 0],
      angle: Math.PI / 6,
      penumbra: 0.5
    }
  };
};

// Performance monitoring
export const useMousePerformance = () => {
  const [fps, setFps] = useState(60);
  const frameCount = useRef(0);
  const lastTime = useRef(performance.now());
  
  useEffect(() => {
    const measureFPS = () => {
      frameCount.current++;
      const now = performance.now();
      
      if (now - lastTime.current >= 1000) {
        setFps(frameCount.current);
        frameCount.current = 0;
        lastTime.current = now;
      }
      
      requestAnimationFrame(measureFPS);
    };
    
    measureFPS();
  }, []);
  
  return { fps, isPerformant: fps > 30 };
};

// Utility functions
export const getMouseDistance = (pos1, pos2) => {
  return Math.sqrt(
    Math.pow(pos1.x - pos2.x, 2) + 
    Math.pow(pos1.y - pos2.y, 2)
  );
};

export const getMouseAngle = (pos1, pos2) => {
  return Math.atan2(pos2.y - pos1.y, pos2.x - pos1.x);
};

export const interpolateMousePosition = (start, end, factor) => {
  return {
    x: start.x + (end.x - start.x) * factor,
    y: start.y + (end.y - start.y) * factor
  };
};
