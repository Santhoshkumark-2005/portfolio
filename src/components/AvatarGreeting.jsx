import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';

// ── Floating particle around avatar ──────────────────────────────────────────
const Orb = ({ angle, radius, color, size, duration }) => {
  const x = Math.cos((angle * Math.PI) / 180) * radius;
  const y = Math.sin((angle * Math.PI) / 180) * radius;
  return (
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration, repeat: Infinity, ease: 'linear' }}
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
    >
      <motion.div
        animate={{ scale: [1, 1.4, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: duration * 0.6, repeat: Infinity }}
        style={{
          position: 'absolute',
          width: size, height: size,
          borderRadius: '50%',
          background: color,
          boxShadow: `0 0 ${size * 2}px ${color}`,
          top: '50%', left: '50%',
          transform: `translate(calc(${x}px - 50%), calc(${y}px - 50%))`,
        }}
      />
    </motion.div>
  );
};

// ── Sound wave bars (lip-sync effect) ────────────────────────────────────────
const WaveBar = ({ delay, isSpeaking }) => (
  <motion.div
    animate={isSpeaking
      ? { scaleY: [1, 3.5, 0.5, 2.8, 0.8, 1], opacity: [0.7, 1, 0.7] }
      : { scaleY: 1, opacity: 0.3 }}
    transition={{ duration: 0.45, repeat: Infinity, delay, ease: 'easeInOut' }}
    style={{
      width: 3, height: 18,
      background: 'linear-gradient(180deg, #8B5CF6, #06B6D4)',
      borderRadius: 4,
      transformOrigin: 'center',
    }}
  />
);

// ── Scan line overlay ─────────────────────────────────────────────────────────
const ScanLine = () => (
  <motion.div
    animate={{ top: ['0%', '100%'] }}
    transition={{ duration: 2.5, repeat: Infinity, ease: 'linear' }}
    style={{
      position: 'absolute', left: 0, right: 0,
      height: 2,
      background: 'linear-gradient(90deg, transparent, rgba(6,182,212,0.8), transparent)',
      boxShadow: '0 0 12px rgba(6,182,212,0.6)',
      pointerEvents: 'none', zIndex: 10,
    }}
  />
);

// ── Eye blink overlay ─────────────────────────────────────────────────────────
const EyeBlink = () => {
  const [blink, setBlink] = useState(false);
  useEffect(() => {
    const randomBlink = () => {
      setBlink(true);
      setTimeout(() => setBlink(false), 150);
      setTimeout(randomBlink, 2000 + Math.random() * 3000);
    };
    const t = setTimeout(randomBlink, 1500);
    return () => clearTimeout(t);
  }, []);

  return (
    <motion.div
      animate={{ scaleY: blink ? 1 : 0 }}
      transition={{ duration: 0.08 }}
      style={{
        position: 'absolute',
        top: '36%', left: '18%', right: '18%',
        height: '8%',
        background: 'rgba(15,23,42,0.92)',
        borderRadius: '0 0 40% 40%',
        pointerEvents: 'none',
        zIndex: 8,
        transformOrigin: 'top',
      }}
    />
  );
};

// ── Lip sync mouth overlay ────────────────────────────────────────────────────
const MouthAnim = () => null;

// ── Data badge overlay ────────────────────────────────────────────────────────
const DataBadge = ({ label, value, pos }) => (
  <motion.div
    initial={{ opacity: 0, x: pos === 'left' ? -20 : 20 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay: 2, duration: 0.5 }}
    style={{
      position: 'absolute',
      [pos === 'left' ? 'left' : 'right']: '-110px',
      top: '35%',
      background: 'rgba(15,23,42,0.85)',
      border: '1px solid rgba(139,92,246,0.35)',
      borderRadius: 10,
      padding: '8px 12px',
      backdropFilter: 'blur(12px)',
      width: 100,
    }}
  >
    <div style={{ fontSize: 9, color: '#64748B', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 2 }}>
      {label}
    </div>
    <div style={{
      fontSize: 13, fontWeight: 700,
      background: 'linear-gradient(135deg, #8B5CF6, #06B6D4)',
      WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
    }}>
      {value}
    </div>
    <motion.div
      animate={{ width: ['0%', '100%', '0%'] }}
      transition={{ duration: 2, repeat: Infinity }}
      style={{ height: 1, background: 'rgba(139,92,246,0.5)', marginTop: 4, borderRadius: 1 }}
    />
  </motion.div>
);

// ── Main AvatarGreeting ───────────────────────────────────────────────────────
const AvatarGreeting = ({ onComplete }) => {
  const [phase, setPhase] = useState('enter');  // enter → greet → idle
  const [dismissed, setDismissed] = useState(false);
  const [showGreeting, setShowGreeting] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [greetDone, setGreetDone] = useState(false);

  // Web Audio chime function
  const playBootChime = () => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();

      // Chime note 1
      const osc1 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
      osc1.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.5); // A5
      gain1.gain.setValueAtTime(0.1, ctx.currentTime);
      gain1.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.6);
      osc1.connect(gain1);
      gain1.connect(ctx.destination);

      // Chime note 2 (harmonized fifth)
      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(783.99, ctx.currentTime + 0.15); // G5
      osc2.frequency.exponentialRampToValueAtTime(1318.51, ctx.currentTime + 0.65); // E6
      gain2.gain.setValueAtTime(0.08, ctx.currentTime + 0.15);
      gain2.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.75);
      osc2.connect(gain2);
      gain2.connect(ctx.destination);

      osc1.start(ctx.currentTime);
      osc1.stop(ctx.currentTime + 0.7);
      osc2.start(ctx.currentTime + 0.15);
      osc2.stop(ctx.currentTime + 0.85);
    } catch (e) {
      console.warn("Audio synthesis chime failed to play:", e);
    }
  };

  // TTS Greeting function
  const speakGreeting = () => {
    try {
      if (!('speechSynthesis' in window)) return;

      // Cancel previous speaking to prevent queue buildup
      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(GREETING);

      // Attempt to pick a premium/natural English voice if available
      const voices = window.speechSynthesis.getVoices();
      const preferredVoice = voices.find(v =>
        v.name.includes('Google US English') ||
        v.name.includes('Microsoft David') ||
        (v.lang.startsWith('en-') && v.name.includes('Natural'))
      );
      if (preferredVoice) {
        utterance.voice = preferredVoice;
      }

      utterance.rate = 1.05; // slightly faster/snappier
      utterance.pitch = 0.95; // slightly deeper, professional tone

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => {
        setIsSpeaking(false);
        setGreetDone(true);
        setPhase('idle');
      };
      utterance.onerror = () => {
        setIsSpeaking(false);
      };

      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.warn("Speech Synthesis failed:", e);
    }
  };

  useEffect(() => {
    // Play sci-fi chime upon load/render
    playBootChime();

    const t1 = setTimeout(() => {
      setShowGreeting(true);
      setPhase('greet');
      speakGreeting();
    }, 1800);

    // Safety fallback just in case TTS fails to trigger or finishes early
    const t2 = setTimeout(() => {
      setIsSpeaking(false);
      setGreetDone(true);
      setPhase('idle');
    }, 8500);

    const t3 = setTimeout(() => handleDismiss(), 11000);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleDismiss = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setDismissed(true);
    setTimeout(() => onComplete(), 700);
  };

  const orbs = [
    { angle: 0, radius: 170, color: 'rgba(139,92,246,0.9)', size: 8, duration: 8 },
    { angle: 90, radius: 170, color: 'rgba(6,182,212,0.9)', size: 6, duration: 10 },
    { angle: 180, radius: 170, color: 'rgba(245,158,11,0.8)', size: 7, duration: 9 },
    { angle: 270, radius: 170, color: 'rgba(236,72,153,0.8)', size: 5, duration: 7 },
    { angle: 45, radius: 210, color: 'rgba(99,102,241,0.7)', size: 5, duration: 12 },
    { angle: 135, radius: 210, color: 'rgba(6,182,212,0.6)', size: 4, duration: 14 },
    { angle: 225, radius: 210, color: 'rgba(139,92,246,0.7)', size: 6, duration: 11 },
    { angle: 315, radius: 210, color: 'rgba(245,158,11,0.6)', size: 5, duration: 13 },
  ];

  return (
    <AnimatePresence>
      {!dismissed && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.7 }}
          style={{
            position: 'fixed', inset: 0, zIndex: 99998,
            background: 'radial-gradient(ellipse at center, rgba(15,23,42,0.97) 0%, rgba(5,5,5,0.99) 100%)',
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          {/* Bg grid */}
          <div style={{
            position: 'absolute', inset: 0, pointerEvents: 'none',
            backgroundImage: `
              linear-gradient(rgba(139,92,246,0.05) 1px, transparent 1px),
              linear-gradient(90deg, rgba(139,92,246,0.05) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }} />

          {/* Ambient glows */}
          <div style={{ position: 'absolute', top: '10%', left: '10%', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(139,92,246,0.12), transparent 70%)', pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', bottom: '10%', right: '10%', width: 350, height: 350, borderRadius: '50%', background: 'radial-gradient(circle, rgba(6,182,212,0.1), transparent 70%)', pointerEvents: 'none' }} />

          {/* ── Avatar card ── */}
          <motion.div
            initial={{ scale: 0.3, opacity: 0, y: 80, rotateY: -30 }}
            animate={{ scale: 1, opacity: 1, y: 0, rotateY: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            style={{ position: 'relative', marginBottom: 40 }}
          >
            {/* Orbiting particles */}
            {orbs.map((o, i) => <Orb key={i} {...o} />)}

            {/* Outer glow ring */}
            <motion.div
              animate={{ scale: [1, 1.06, 1], opacity: [0.4, 0.8, 0.4] }}
              transition={{ duration: 3, repeat: Infinity }}
              style={{
                position: 'absolute', inset: -20,
                borderRadius: '50%',
                background: 'conic-gradient(from 0deg, #8B5CF6, #06B6D4, #F59E0B, #EC4899, #8B5CF6)',
                filter: 'blur(16px)',
                zIndex: -1,
              }}
            />

            {/* Rotating border ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              style={{
                position: 'absolute', inset: -6,
                borderRadius: '50%',
                border: '2px dashed rgba(139,92,246,0.5)',
                zIndex: 5,
              }}
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
              style={{
                position: 'absolute', inset: -14,
                borderRadius: '50%',
                border: '1px dashed rgba(6,182,212,0.3)',
                zIndex: 5,
              }}
            />

            {/* Subtle head float */}
            <motion.div
              animate={{
                y: [0, -8, 0, -4, 0],
                rotate: [0, 1, -1, 0.5, 0],
              }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              style={{ position: 'relative' }}
            >
              {/* Photo frame */}
              <div style={{
                width: 220, height: 220,
                borderRadius: '50%',
                overflow: 'hidden',
                border: '4px solid transparent',
                background: 'linear-gradient(135deg, #8B5CF6, #06B6D4) border-box',
                position: 'relative',
                boxShadow: '0 0 60px rgba(139,92,246,0.6), 0 0 120px rgba(6,182,212,0.2)',
              }}>
                <img
                  src="/santhosh.png"
                  alt="Santhosh Kumar"
                  style={{
                    width: '100%', height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'top center',
                    filter: 'brightness(1.05) contrast(1.05) saturate(1.1)',
                  }}
                />

                {/* Eye blink */}
                <EyeBlink />

                {/* Lip sync */}
                <MouthAnim isSpeaking={isSpeaking} />

                {/* Scan line */}
                {phase === 'greet' && <ScanLine />}

                {/* Holographic overlay */}
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(180deg, rgba(139,92,246,0.08) 0%, transparent 40%, rgba(6,182,212,0.06) 100%)',
                  pointerEvents: 'none',
                }} />
              </div>

              {/* Data badges (desktop only) */}
              <div className="avatar-badges">
                <DataBadge label="Status" value="Online" pos="left" />
                <DataBadge label="Stack" value="Full Stack" pos="right" />
              </div>
            </motion.div>
          </motion.div>

          {/* ── Name + role ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.6 }}
            style={{ textAlign: 'center', marginBottom: 24 }}
          >
            <h2 style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontWeight: 800, fontSize: 'clamp(22px, 4vw, 32px)',
              color: 'white', marginBottom: 6,
            }}>
              Santhosh Kumar K
            </h2>
            <p style={{
              fontFamily: 'Orbitron, monospace',
              fontSize: 11, letterSpacing: 3, fontWeight: 600,
              color: '#8B5CF6', textTransform: 'uppercase',
            }}>
              Full Stack Developer
            </p>
          </motion.div>

          {/* ── Greeting text box ── */}
          <AnimatePresence>
            {showGreeting && (
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                style={{
                  background: 'rgba(15,23,42,0.8)',
                  border: '1px solid rgba(139,92,246,0.3)',
                  borderRadius: 20,
                  padding: '20px 32px',
                  maxWidth: 500,
                  textAlign: 'center',
                  backdropFilter: 'blur(20px)',
                  marginBottom: 28,
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                {/* shimmer sweep */}
                <motion.div
                  animate={{ x: ['-100%', '200%'] }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
                  style={{
                    position: 'absolute', top: 0, left: 0,
                    width: '40%', height: '100%',
                    background: 'linear-gradient(90deg, transparent, rgba(139,92,246,0.08), transparent)',
                    transform: 'skewX(-15deg)',
                    pointerEvents: 'none',
                  }}
                />

                {/* AI indicator dot */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 12 }}>
                  <motion.div
                    animate={{ scale: [1, 1.4, 1], opacity: [0.6, 1, 0.6] }}
                    transition={{ duration: 1.2, repeat: Infinity }}
                    style={{ width: 8, height: 8, borderRadius: '50%', background: '#22C55E', boxShadow: '0 0 12px #22C55E' }}
                  />
                  <span style={{ fontSize: 11, color: '#22C55E', fontWeight: 600, letterSpacing: 2, textTransform: 'uppercase', fontFamily: 'Orbitron, monospace' }}>
                    AI GREETING ACTIVE
                  </span>
                </div>

                <p style={{
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontSize: 'clamp(15px, 2.5vw, 19px)',
                  fontWeight: 600, color: '#E2E8F0',
                  lineHeight: 1.6, minHeight: 56,
                }}>
                  <TypingGreeting done={() => { }} />
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ── Waveform / lip sync bars ── */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: showGreeting ? 1 : 0 }}
            style={{
              display: 'flex', alignItems: 'center', gap: 5,
              marginBottom: 32, height: 30,
            }}
          >
            {[0, 0.07, 0.14, 0.21, 0.28, 0.21, 0.14, 0.07, 0].map((d, i) => (
              <WaveBar key={i} delay={d} isSpeaking={isSpeaking} />
            ))}
          </motion.div>

          {/* ── CTA buttons ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: greetDone ? 1 : 0.5, y: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            style={{ display: 'flex', gap: 16, flexWrap: 'wrap', justifyContent: 'center' }}
          >
            <motion.button
              whileHover={{ scale: 1.06, boxShadow: '0 20px 50px rgba(139,92,246,0.5)' }}
              whileTap={{ scale: 0.96 }}
              onClick={handleDismiss}
              style={{
                background: 'linear-gradient(135deg, #8B5CF6, #06B6D4)',
                border: 'none', padding: '14px 36px', borderRadius: 50,
                color: 'white', fontWeight: 700, fontSize: 15,
                cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 10,
                fontFamily: 'Space Grotesk, sans-serif',
                position: 'relative', overflow: 'hidden',
              }}
            >
              <motion.span animate={{ x: [0, 4, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
                →
              </motion.span>
              Enter Portfolio
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={handleDismiss}
              style={{
                background: 'transparent',
                border: '1px solid rgba(255,255,255,0.1)',
                padding: '14px 28px', borderRadius: 50,
                color: '#64748B', fontWeight: 500, fontSize: 14,
                cursor: 'pointer', fontFamily: 'Space Grotesk, sans-serif',
              }}
            >
              Skip
            </motion.button>
          </motion.div>

          <style>{`
            @media (max-width: 640px) { .avatar-badges { display: none; } }
          `}</style>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// ── Typewriter greeting (standalone, no react-type-animation dep loop) ────────
const GREETING = "Welcome to my portfolio! I'm Santhosh Kumar, a Full Stack Developer passionate about building extraordinary digital experiences.";

const TypingGreeting = ({ done }) => {
  const [text, setText] = useState('');
  const i = useRef(0);

  useEffect(() => {
    const type = () => {
      if (i.current < GREETING.length) {
        setText(GREETING.slice(0, i.current + 1));
        i.current++;
        setTimeout(type, 38);
      } else {
        done();
      }
    };
    const t = setTimeout(type, 300);
    return () => clearTimeout(t);
  }, []);

  return (
    <span>
      {text}
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.6, repeat: Infinity }}
        style={{ color: '#8B5CF6', marginLeft: 1 }}
      >|</motion.span>
    </span>
  );
};

export default AvatarGreeting;
