import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';

const navLinks = [
  { to: 'hero', label: 'Home' },
  { to: 'about', label: 'About' },
  { to: 'skills', label: 'Skills' },
  { to: 'projects', label: 'Projects' },
  { to: 'experience', label: 'Experience' },
  { to: 'certificates', label: 'Certificates' },
  { to: 'services', label: 'Services' },
  { to: 'contact', label: 'Contact' },
];

const scrollToSection = (id) => {
  const el = document.getElementById(id);
  if (el) {
    const offset = 80;
    const top = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  }
};

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState('hero');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      // Determine active section
      const sections = navLinks.map((l) => l.to);
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 120) {
          setActive(sections[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0,
          zIndex: 1000, padding: '0 24px',
        }}
      >
        <div style={{
          maxWidth: 1280, margin: '0 auto',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          height: 72,
          borderRadius: scrolled ? 16 : 0,
          marginTop: scrolled ? 12 : 0,
          padding: '0 28px',
          background: scrolled ? 'rgba(5, 5, 5, 0.85)' : 'transparent',
          backdropFilter: scrolled ? 'blur(24px)' : 'none',
          border: scrolled ? '1px solid rgba(139, 92, 246, 0.15)' : 'none',
          boxShadow: scrolled ? '0 8px 32px rgba(0, 0, 0, 0.4)' : 'none',
          transition: 'all 0.4s ease',
        }}>
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            onClick={() => scrollToSection('hero')}
            style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}
          >
            <div style={{
              width: 38, height: 38,
              background: 'linear-gradient(135deg, #8B5CF6, #06B6D4)',
              borderRadius: 10,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'Orbitron, monospace', fontWeight: 700, fontSize: 16, color: 'white',
              boxShadow: '0 0 20px rgba(139, 92, 246, 0.5)',
            }}>
              SK
            </div>
            <span style={{
              fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: 18,
              background: 'linear-gradient(135deg, #8B5CF6, #06B6D4)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            }}>
              Santhosh Kumar
            </span>
          </motion.div>

          {/* Desktop Links */}
          <div style={{ display: 'flex', gap: 4, alignItems: 'center' }} className="nav-desktop">
            {navLinks.map((link) => (
              <motion.div
                key={link.to}
                whileHover={{ scale: 1.05 }}
                onClick={() => scrollToSection(link.to)}
                style={{
                  padding: '8px 16px', borderRadius: 50,
                  fontSize: 14, fontWeight: 500, cursor: 'pointer',
                  color: active === link.to ? '#A78BFA' : '#94A3B8',
                  background: active === link.to ? 'rgba(139, 92, 246, 0.12)' : 'transparent',
                  border: active === link.to ? '1px solid rgba(139, 92, 246, 0.3)' : '1px solid transparent',
                  transition: 'all 0.3s ease',
                }}
              >
                {link.label}
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 0 25px rgba(139, 92, 246, 0.5)' }}
            whileTap={{ scale: 0.97 }}
            onClick={() => scrollToSection('contact')}
            style={{
              background: 'linear-gradient(135deg, #8B5CF6, #06B6D4)',
              border: 'none', padding: '10px 24px', borderRadius: 50,
              color: 'white', fontWeight: 600, fontSize: 14, cursor: 'pointer',
            }}
            className="nav-desktop"
          >
            Hire Me
          </motion.button>

          {/* Hamburger */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{
              background: 'rgba(139, 92, 246, 0.1)',
              border: '1px solid rgba(139, 92, 246, 0.3)',
              borderRadius: 10, padding: 10,
              color: '#A78BFA', cursor: 'pointer',
              display: 'none', alignItems: 'center', justifyContent: 'center',
            }}
            className="nav-mobile-btn"
          >
            {mobileOpen ? <FiX size={20} /> : <FiMenu size={20} />}
          </motion.button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            style={{
              position: 'fixed', top: 0, right: 0, width: 280, height: '100vh',
              background: 'rgba(5, 5, 5, 0.97)', backdropFilter: 'blur(30px)',
              border: '1px solid rgba(139, 92, 246, 0.2)',
              zIndex: 9999, padding: '100px 32px 32px',
              display: 'flex', flexDirection: 'column', gap: 8,
            }}
          >
            <motion.button
              onClick={() => setMobileOpen(false)}
              style={{
                position: 'absolute', top: 24, right: 24,
                background: 'rgba(139, 92, 246, 0.1)',
                border: '1px solid rgba(139, 92, 246, 0.3)',
                borderRadius: 10, padding: 10, color: '#A78BFA', cursor: 'pointer',
              }}
            >
              <FiX size={20} />
            </motion.button>

            {navLinks.map((link, i) => (
              <motion.div
                key={link.to}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
                onClick={() => { scrollToSection(link.to); setMobileOpen(false); }}
                style={{
                  padding: '14px 20px', borderRadius: 12,
                  color: '#E2E8F0', fontWeight: 500, fontSize: 16, cursor: 'pointer',
                  border: '1px solid rgba(139, 92, 246, 0.1)', marginBottom: 4,
                }}
              >
                {link.label}
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 900px) {
          .nav-desktop { display: none !important; }
          .nav-mobile-btn { display: flex !important; }
        }
      `}</style>
    </>
  );
};

export default Navbar;
