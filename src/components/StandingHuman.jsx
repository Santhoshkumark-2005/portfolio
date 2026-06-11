import React, { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

// Eye blink overlay
const Eyelids = () => {
  const [blink, setBlink] = useState(false);

  useEffect(() => {
    const triggerBlink = () => {
      setBlink(true);
      setTimeout(() => setBlink(false), 150);
      setTimeout(triggerBlink, 3000 + Math.random() * 4000);
    };
    const delay = setTimeout(triggerBlink, 2000);
    return () => clearTimeout(delay);
  }, []);

  return (
    <>
      {/* Left eye lid */}
      <motion.div
        animate={{ scaleY: blink ? 1 : 0 }}
        transition={{ duration: 0.1 }}
        style={{
          position: 'absolute',
          top: '41%',
          left: '30%',
          width: '14%',
          height: '6%',
          background: '#1a1412', // Darker skin tone matching eye area shadow
          borderRadius: '50% 50% 10% 10%',
          transformOrigin: 'top',
          zIndex: 10,
        }}
      />
      {/* Right eye lid */}
      <motion.div
        animate={{ scaleY: blink ? 1 : 0 }}
        transition={{ duration: 0.1 }}
        style={{
          position: 'absolute',
          top: '41%',
          right: '30%',
          width: '14%',
          height: '6%',
          background: '#1a1412',
          borderRadius: '50% 50% 10% 10%',
          transformOrigin: 'top',
          zIndex: 10,
        }}
      />
    </>
  );
};

const StandingHuman = () => {
  const containerRef = useRef(null);

  // Mouse tracking variables
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs for rotation
  const springX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 60, damping: 20 });

  // Transforms for head tracking (subtle movements)
  const headRotateY = useTransform(springX, [-200, 200], [-8, 8]);
  const headRotateX = useTransform(springY, [-200, 200], [6, -6]);
  const headMoveX = useTransform(springX, [-200, 200], [-3, 3]);
  const headMoveY = useTransform(springY, [-200, 200], [-2, 2]);

  // Track mouse movement
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      mouseX.set(e.clientX - centerX);
      mouseY.set(e.clientY - centerY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'relative',
        width: 320,
        height: 480,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-end',
        pointerEvents: 'auto',
      }}
    >
      {/* Futuristic Portal Backdrop */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
        style={{
          position: 'absolute',
          bottom: 0,
          width: 280,
          height: 440,
          borderRadius: '140px 140px 0 0',
          background: 'radial-gradient(ellipse at bottom, rgba(139,92,246,0.15) 0%, rgba(6,182,212,0.05) 50%, transparent 100%)',
          border: '1px solid rgba(139, 92, 246, 0.15)',
          borderBottom: 'none',
          zIndex: 0,
        }}
      >
        {/* Portal Ring Glow */}
        <motion.div
          animate={{ opacity: [0.3, 0.6, 0.3], scale: [0.98, 1.02, 0.98] }}
          transition={{ duration: 3, repeat: Infinity }}
          style={{
            position: 'absolute',
            inset: -2,
            borderRadius: '140px 140px 0 0',
            border: '2px solid rgba(6, 182, 212, 0.3)',
            borderBottom: 'none',
            filter: 'blur(4px)',
          }}
        />
      </motion.div>

      {/* Main Human Container with cinematic walk-in entry */}
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.2, delay: 0.5, ease: 'easeOut' }}
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-end',
          zIndex: 1,
        }}
      >
        {/* Breathing & Micro-movement wrapper */}
        <motion.div
          animate={{
            y: [0, -4, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'flex-end',
          }}
        >
          {/* Base Body - Professional suit body */}
          <img
            src="/suit_body.png"
            alt="Professional Suit Body"
            style={{
              width: '100%',
              height: 'auto',
              objectFit: 'contain',
              zIndex: 2,
              pointerEvents: 'none',
              filter: 'drop-shadow(0 15px 35px rgba(0,0,0,0.6))',
            }}
          />

          {/* User Face Overlay precisely aligned to the suit neck */}
          <motion.div
            style={{
              position: 'absolute',
              top: 64, // Exact top coordinate from fine-tuning
              left: 121, // Exact left coordinate from fine-tuning
              width: 78,
              height: 78,
              zIndex: 3,
              rotateY: headRotateY,
              rotateX: headRotateX,
              x: headMoveX,
              y: headMoveY,
              transformStyle: 'preserve-3d',
            }}
          >
            {/* User Face Image */}
            <img
              src="/santhosh.png"
              alt="Santhosh Kumar Face"
              style={{
                width: '100%',
                height: '100%',
                borderRadius: '50%',
                objectFit: 'cover',
                objectPosition: 'center 20%',
                filter: 'brightness(1.03) contrast(1.02) saturate(1.05)',
                boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
              }}
            />

            {/* Natural Eye Blinking Overlay */}
            <Eyelids />
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default StandingHuman;
