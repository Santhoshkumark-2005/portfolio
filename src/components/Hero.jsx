import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { FiArrowDown, FiMail, FiDownload, FiEye } from 'react-icons/fi';
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa';

const scrollTo = (id) => {
  const el = document.getElementById(id);
  if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top, behavior: 'smooth' });
  }
};

const FloatingShape = ({ size, color, x, y, delay, duration }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: [0.15, 0.4, 0.15], y: [0, -30, 0], x: [0, 15, 0], rotate: [0, 180, 360] }}
    transition={{ duration, repeat: Infinity, delay, ease: 'easeInOut' }}
    style={{
      position: 'absolute', width: size, height: size,
      borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%',
      background: `radial-gradient(circle, ${color}, transparent)`,
      left: x, top: y, filter: 'blur(1px)', pointerEvents: 'none',
    }}
  />
);

const Hero = () => {
  const containerRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });
  const rotateX = useTransform(springY, [-300, 300], [10, -10]);
  const rotateY = useTransform(springX, [-400, 400], [-10, 10]);

  const handleMouseMove = (e) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };

  const shapes = [
    { size: 300, color: 'rgba(139,92,246,0.18)', x: '-5%', y: '10%', delay: 0, duration: 8 },
    { size: 200, color: 'rgba(6,182,212,0.15)', x: '75%', y: '15%', delay: 2, duration: 10 },
    { size: 150, color: 'rgba(245,158,11,0.12)', x: '60%', y: '65%', delay: 1, duration: 12 },
    { size: 180, color: 'rgba(236,72,153,0.12)', x: '10%', y: '70%', delay: 3, duration: 9 },
    { size: 100, color: 'rgba(59,130,246,0.15)', x: '85%', y: '55%', delay: 1.5, duration: 7 },
  ];

  return (
    <section
      id="hero"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      style={{
        minHeight: '100vh',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        position: 'relative', overflow: 'hidden',
        background: 'radial-gradient(ellipse at 50% 50%, rgba(139,92,246,0.08) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(6,182,212,0.06) 0%, transparent 50%), #050505',
        padding: '120px 0 65px',
      }}
    >
      {shapes.map((s, i) => <FloatingShape key={i} {...s} />)}

      {/* Grid */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: `
          linear-gradient(rgba(139,92,246,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(139,92,246,0.04) 1px, transparent 1px)
        `,
        backgroundSize: '80px 80px',
      }} />

      {/* Glow lines */}
      <motion.div
        animate={{ opacity: [0.3, 0.7, 0.3] }}
        transition={{ duration: 4, repeat: Infinity }}
        style={{
          position: 'absolute', top: '30%', left: 0, right: 0, height: 1,
          background: 'linear-gradient(90deg, transparent, rgba(139,92,246,0.3), transparent)',
          pointerEvents: 'none',
        }}
      />
      <motion.div
        animate={{ opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 6, repeat: Infinity, delay: 2 }}
        style={{
          position: 'absolute', top: '70%', left: 0, right: 0, height: 1,
          background: 'linear-gradient(90deg, transparent, rgba(6,182,212,0.3), transparent)',
          pointerEvents: 'none',
        }}
      />

      {/* Centered content wrapper */}
      <div className="hero-grid-wrapper" style={{
        position: 'relative',
        zIndex: 2,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        maxWidth: 1280,
        padding: '0 40px',
      }}>

        {/* Right column: Content Info */}
        <div className="hero-text-content" style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          maxWidth: 800,
          width: '100%',
        }}>

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: 'rgba(139, 92, 246, 0.1)',
              border: '1px solid rgba(139, 92, 246, 0.3)',
              borderRadius: 50, padding: '8px 20px',
              fontSize: 13, fontWeight: 600, color: '#A78BFA',
              letterSpacing: 2, textTransform: 'uppercase', marginBottom: 24,
            }}
          >
            <motion.div
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{ width: 6, height: 6, borderRadius: '50%', background: '#06B6D4' }}
            />
            Available for Freelance Work
          </motion.div>

          {/* Name */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ perspective: 1000, width: '100%' }}
          >
            <motion.h1
              style={{
                fontFamily: 'Space Grotesk, sans-serif', fontWeight: 800,
                fontSize: 'clamp(36px, 5.5vw, 72px)', lineHeight: 1.1,
                letterSpacing: '-2px', marginBottom: 12, color: 'white',
                rotateX, rotateY,
              }}
            >
              Santhosh{' '}
              <span style={{
                background: 'linear-gradient(135deg, #8B5CF6 0%, #06B6D4 50%, #F59E0B 100%)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
              }}>
                Kumar
              </span>
            </motion.h1>
          </motion.div>

          {/* Typewriter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            style={{
              fontSize: 'clamp(18px, 2.5vw, 22px)', fontFamily: 'Space Grotesk, sans-serif',
              fontWeight: 500, color: '#94A3B8', marginBottom: 20, height: 40,
              width: '100%',
            }}
          >
            <span style={{ color: '#6B7280' }}>I build </span>
            <TypeAnimation
              sequence={[
                'Full Stack Web Apps', 2000, 'ERP Systems', 2000,
                'React.js Frontends', 2000, 'Node.js Backends', 2000,
                'Scalable Solutions', 2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              style={{
                background: 'linear-gradient(135deg, #8B5CF6, #06B6D4)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', fontWeight: 700,
              }}
            />
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            style={{
              fontSize: 'clamp(14px, 1.8vw, 15px)', color: '#64748B',
              width: '100%', marginBottom: 32, lineHeight: 1.8,
              margin: '0 auto 32px',
              maxWidth: 600,
            }}
          >
            Full Stack Developer crafting high-performance web applications and enterprise ERP systems.
            Passionate about clean code, elegant UIs, and scalable architectures.
          </motion.p>

          {/* Buttons: Added View Resume Button next to Download */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 40, width: '100%', justifyContent: 'center' }}
          >
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 20px 50px rgba(139,92,246,0.4)' }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollTo('projects')}
              style={{
                background: 'linear-gradient(135deg, #8B5CF6, #06B6D4)',
                border: 'none', padding: '14px 28px', borderRadius: 50,
                color: 'white', fontWeight: 700, fontSize: 14, cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: 8,
              }}
            >
              View Work
              <FiArrowDown />
            </motion.button>

            {/* View Resume Button (Opens in Tab) */}
            <motion.a
              href="/Santhosh%20Kumar.K_Resume%20(1).pdf"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{
                scale: 1.05,
                boxShadow: '0 20px 50px rgba(6,182,212,0.3)',
              }}
              whileTap={{ scale: 0.97 }}
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(6,182,212,0.4)',
                padding: '14px 28px', borderRadius: 50,
                color: '#06B6D4', fontWeight: 700, fontSize: 14, cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: 8,
                textDecoration: 'none',
                backdropFilter: 'blur(10px)',
              }}
            >
              <FiEye size={16} />
              View Resume
            </motion.a>

            {/* Download Resume Button */}
            <motion.a
              href="/Santhosh%20Kumar.K_Resume%20(1).pdf"
              download="Santhosh_Kumar_K_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{
                scale: 1.05,
                boxShadow: '0 20px 50px rgba(245,158,11,0.3)',
              }}
              whileTap={{ scale: 0.97 }}
              style={{
                background: 'linear-gradient(135deg, #F59E0B, #EF4444)',
                border: 'none', padding: '14px 28px', borderRadius: 50,
                color: 'white', fontWeight: 700, fontSize: 14, cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: 8,
                textDecoration: 'none',
                boxShadow: '0 8px 24px rgba(245,158,11,0.2)',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <FiDownload size={16} />
              Download Resume
            </motion.a>

            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(139,92,246,0.15)' }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollTo('contact')}
              style={{
                background: 'transparent',
                border: '2px solid rgba(139, 92, 246, 0.4)',
                padding: '12px 26px', borderRadius: 50,
                color: '#A78BFA', fontWeight: 600, fontSize: 14, cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: 8,
                backdropFilter: 'blur(10px)',
              }}
            >
              <FiMail /> Contact Me
            </motion.button>
          </motion.div>

          {/* Social Links - Updated email link to santhoshkumar97427@gmail.com */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
            style={{ display: 'flex', gap: 14, marginBottom: 20, justifyContent: 'center' }}
          >
            {[
              { icon: FaGithub, href: 'https://github.com/Santhoshkumark-2005', label: 'GitHub', color: '#E2E8F0' },
              { icon: FaLinkedin, href: 'https://www.linkedin.com/in/santhosh-kumar-6a498a2a0', label: 'LinkedIn', color: '#0EA5E9' },
              { icon: FaWhatsapp, href: 'https://wa.me/918122641033', label: 'WhatsApp', color: '#22C55E' },
              { icon: FiMail, href: 'mailto:santhoshkumar97427@gmail.com', label: 'Email', color: '#F59E0B' },
            ].map(({ icon: Icon, href, label, color }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, y: -4 }}
                whileTap={{ scale: 0.9 }}
                title={label}
                style={{
                  width: 44, height: 44, borderRadius: 12,
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color, backdropFilter: 'blur(10px)',
                }}
              >
                <Icon size={18} />
              </motion.a>
            ))}
          </motion.div>

        </div>
      </div>

      {/* Floating stats */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        style={{
          position: 'absolute', right: '4%', top: '50%', transform: 'translateY(-50%)',
          display: 'flex', flexDirection: 'column', gap: 16,
        }}
        className="hero-stats"
      >
        {[
          { value: '8+', label: 'Projects' },
          { value: '2+', label: 'Years Exp' },
          { value: '100%', label: 'Dedication' },
        ].map((s) => (
          <motion.div
            key={s.label}
            whileHover={{ scale: 1.05, x: -5 }}
            style={{
              background: 'rgba(15,23,42,0.7)',
              border: '1px solid rgba(139,92,246,0.2)',
              borderRadius: 16, padding: '16px 20px', textAlign: 'center',
              backdropFilter: 'blur(20px)',
            }}
          >
            <div style={{
              fontFamily: 'Space Grotesk, sans-serif', fontWeight: 800, fontSize: 24,
              background: 'linear-gradient(135deg, #8B5CF6, #06B6D4)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            }}>
              {s.value}
            </div>
            <div style={{ fontSize: 11, color: '#64748B', marginTop: 4, letterSpacing: 1 }}>{s.label}</div>
          </motion.div>
        ))}
      </motion.div>

      <style>{`
        @media (max-width: 1100px) {
          .hero-stats { display: none !important; }
        }
        @media (max-width: 960px) {
          .hero-grid-wrapper {
            flex-direction: column-reverse !important;
            padding: 100px 20px 20px !important;
            gap: 40px !important;
            align-items: center !important;
          }
          .hero-text-content {
            align-items: center !important;
            text-align: center !important;
          }
          .hero-text-content > div {
            justify-content: center !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
