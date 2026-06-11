import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const CustomCursor = () => {
  const cursorRef = useRef(null);
  const glowRef = useRef(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 20, stiffness: 400 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  const glowConfig = { damping: 35, stiffness: 150 };
  const glowX = useSpring(mouseX, glowConfig);
  const glowY = useSpring(mouseY, glowConfig);

  useEffect(() => {
    const moveCursor = (e) => {
      mouseX.set(e.clientX - 10);
      mouseY.set(e.clientY - 10);
      glowX.set ? null : null;
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    const handleHoverIn = () => setIsHovering(true);
    const handleHoverOut = () => setIsHovering(false);

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    const interactibles = document.querySelectorAll('a, button, [data-cursor]');
    interactibles.forEach((el) => {
      el.addEventListener('mouseenter', handleHoverIn);
      el.addEventListener('mouseleave', handleHoverOut);
    });

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  return (
    <>
      {/* Main cursor dot */}
      <motion.div
        ref={cursorRef}
        style={{
          position: 'fixed',
          top: 0, left: 0,
          x: cursorX,
          y: cursorY,
          width: isHovering ? 40 : isClicking ? 14 : 20,
          height: isHovering ? 40 : isClicking ? 14 : 20,
          border: `2px solid ${isHovering ? '#8B5CF6' : '#06B6D4'}`,
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 99999,
          mixBlendMode: 'difference',
          transition: 'width 0.3s ease, height 0.3s ease, border-color 0.3s ease',
        }}
      />
      {/* Glow trail */}
      <motion.div
        ref={glowRef}
        style={{
          position: 'fixed',
          top: 0, left: 0,
          x: glowX,
          y: glowY,
          width: 40, height: 40,
          background: 'radial-gradient(circle, rgba(139, 92, 246, 0.25), transparent)',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 99998,
        }}
      />
    </>
  );
};

export default CustomCursor;
