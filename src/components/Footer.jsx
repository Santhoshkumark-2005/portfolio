import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiHeart, FiArrowUp } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

const scrollTo = (id) => {
  const el = document.getElementById(id);
  if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top, behavior: 'smooth' });
  }
};

const navSections = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
];

const Footer = () => {
  return (
    <footer style={{
      padding: '60px 24px 32px',
      background: 'rgba(5,5,5,0.95)',
      borderTop: '1px solid rgba(139,92,246,0.12)',
      position: 'relative', zIndex: 2,
    }}>
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 1,
        background: 'linear-gradient(90deg, transparent, rgba(139,92,246,0.5), rgba(6,182,212,0.5), transparent)',
      }} />

      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 48, marginBottom: 56,
        }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <div style={{
                width: 38, height: 38,
                background: 'linear-gradient(135deg, #8B5CF6, #06B6D4)',
                borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'Orbitron, monospace', fontWeight: 700, fontSize: 16, color: 'white',
                boxShadow: '0 0 20px rgba(139,92,246,0.4)',
              }}>SK</div>
              <span style={{
                fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: 18,
                background: 'linear-gradient(135deg, #8B5CF6, #06B6D4)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              }}>Santhosh Kumar</span>
            </div>
            <p style={{ color: '#475569', fontSize: 14, lineHeight: 1.7, marginBottom: 20 }}>
              Full Stack Developer crafting enterprise solutions and premium web experiences.
            </p>
            <div style={{ display: 'flex', gap: 10 }}>
              {[
                { icon: FiGithub, href: 'https://github.com/Santhoshkumark-2005' },
                { icon: FiLinkedin, href: 'https://www.linkedin.com/in/santhosh-kumar-6a498a2a0' },
                { icon: FaWhatsapp, href: 'https://wa.me/918122641033' },
                 { icon: FiMail, href: 'mailto:santhoshkumar97427@gmail.com' },
              ].map(({ icon: Icon, href }, i) => (
                <motion.a
                  key={i} href={href} target="_blank"
                  whileHover={{ scale: 1.2, y: -2 }}
                  style={{
                    width: 36, height: 36, borderRadius: 10,
                    background: 'rgba(139,92,246,0.1)',
                    border: '1px solid rgba(139,92,246,0.2)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#8B5CF6',
                  }}
                >
                  <Icon size={16} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 style={{
              fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: 14,
              color: 'white', marginBottom: 20, letterSpacing: 1, textTransform: 'uppercase',
            }}>Navigation</h4>
            {navSections.map(({ id, label }) => (
              <motion.div
                key={id}
                whileHover={{ x: 4, color: '#8B5CF6' }}
                onClick={() => scrollTo(id)}
                style={{ color: '#475569', fontSize: 14, marginBottom: 10, cursor: 'pointer', transition: 'color 0.2s ease' }}
              >
                → {label}
              </motion.div>
            ))}
          </div>

          {/* Services */}
          <div>
            <h4 style={{
              fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: 14,
              color: 'white', marginBottom: 20, letterSpacing: 1, textTransform: 'uppercase',
            }}>Services</h4>
            {['ERP Development', 'Web Development', 'Bug Fixing', 'Database Design', 'Freelancing', 'Performance Optimization'].map((s) => (
              <motion.div
                key={s}
                whileHover={{ x: 4, color: '#06B6D4' }}
                style={{ color: '#475569', fontSize: 14, marginBottom: 10, transition: 'color 0.2s ease' }}
              >
                → {s}
              </motion.div>
            ))}
          </div>

          {/* Contact */}
          <div>
            <h4 style={{
              fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: 14,
              color: 'white', marginBottom: 20, letterSpacing: 1, textTransform: 'uppercase',
            }}>Get in Touch</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ color: '#475569', fontSize: 14 }}>📧 santhoshkumar97427@gmail.com</div>
              <div style={{ color: '#475569', fontSize: 14 }}>📱 +91 8122641033</div>
              <div style={{ color: '#475569', fontSize: 14 }}>📍 Coimbatore, Tamil Nadu</div>
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 4,
                padding: '6px 14px',
                background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.3)',
                borderRadius: 50, fontSize: 12, color: '#22C55E', fontWeight: 600, width: 'fit-content',
              }}>
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#22C55E' }} />
                Open to Work
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: 24,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16,
        }}>
          <p style={{ color: '#334155', fontSize: 13 }}>
            © 2026 Santhosh Kumar K. Built with{' '}
            <FiHeart style={{ display: 'inline', color: '#EC4899' }} size={12} />
            {' '}using React & Framer Motion.
          </p>
          <p style={{ color: '#334155', fontSize: 13 }}>
            Designed & Developed by{' '}
            <span style={{
              background: 'linear-gradient(135deg, #8B5CF6, #06B6D4)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', fontWeight: 600,
            }}>
              Santhosh Kumar K
            </span>
          </p>
        </div>
      </div>

      {/* Back to top */}
      <motion.button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        whileHover={{ scale: 1.1, boxShadow: '0 12px 30px rgba(139,92,246,0.4)' }}
        whileTap={{ scale: 0.9 }}
        style={{
          position: 'fixed', bottom: 32, right: 32,
          width: 48, height: 48, borderRadius: '50%',
          background: 'linear-gradient(135deg, #8B5CF6, #06B6D4)',
          border: 'none', color: 'white', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 999, boxShadow: '0 8px 24px rgba(139,92,246,0.4)',
        }}
      >
        <FiArrowUp size={20} />
      </motion.button>
    </footer>
  );
};

export default Footer;
