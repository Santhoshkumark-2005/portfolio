import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setPhase(1);
            setTimeout(onComplete, 800);
          }, 300);
          return 100;
        }
        return prev + Math.random() * 4 + 1;
      });
    }, 40);
    return () => clearInterval(timer);
  }, [onComplete]);

  const letters = 'SANTHOSH'.split('');

  return (
    <AnimatePresence>
      {phase === 0 && (
        <motion.div
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          style={{
            position: 'fixed',
            inset: 0,
            background: '#050505',
            zIndex: 999999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column',
            gap: 40,
          }}
        >
          {/* Orbiting rings */}
          <div style={{ position: 'relative', width: 160, height: 160 }}>
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
                transition={{ duration: 3 + i * 0.8, repeat: Infinity, ease: 'linear' }}
                style={{
                  position: 'absolute',
                  inset: i * 20,
                  border: `2px solid`,
                  borderColor: ['rgba(139,92,246,0.8)', 'rgba(6,182,212,0.6)', 'rgba(245,158,11,0.4)'][i],
                  borderRadius: '50%',
                  borderTopColor: 'transparent',
                  borderRightColor: 'transparent',
                }}
              />
            ))}
            <div style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'Orbitron, monospace',
              fontWeight: 900,
              fontSize: 22,
              background: 'linear-gradient(135deg, #8B5CF6, #06B6D4)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>
              SK
            </div>
          </div>

          {/* Animated name */}
          <div style={{ display: 'flex', gap: 4 }}>
            {letters.map((letter, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                style={{
                  fontFamily: 'Orbitron, monospace',
                  fontWeight: 700,
                  fontSize: 28,
                  background: 'linear-gradient(135deg, #8B5CF6, #06B6D4)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  letterSpacing: 4,
                }}
              >
                {letter}
              </motion.span>
            ))}
          </div>

          {/* Progress bar */}
          <div style={{ width: 280 }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: 10,
              fontSize: 12,
              color: '#475569',
              fontFamily: 'Orbitron, monospace',
            }}>
              <span>Initializing Portfolio</span>
              <span style={{ color: '#8B5CF6' }}>{Math.floor(progress)}%</span>
            </div>
            <div style={{
              width: '100%', height: 3,
              background: 'rgba(139, 92, 246, 0.1)',
              borderRadius: 4,
              overflow: 'hidden',
            }}>
              <motion.div
                style={{
                  height: '100%',
                  background: 'linear-gradient(90deg, #8B5CF6, #06B6D4, #F59E0B)',
                  borderRadius: 4,
                  width: `${progress}%`,
                  boxShadow: '0 0 12px rgba(139, 92, 246, 0.6)',
                  transition: 'width 0.1s linear',
                }}
              />
            </div>
          </div>

          {/* Dots */}
          <div style={{ display: 'flex', gap: 8 }}>
            {[0, 1, 2, 3].map((i) => (
              <motion.div
                key={i}
                animate={{ scale: [1, 1.5, 1], opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
                style={{
                  width: 6, height: 6,
                  borderRadius: '50%',
                  background: ['#8B5CF6', '#06B6D4', '#F59E0B', '#EC4899'][i],
                }}
              />
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingScreen;
