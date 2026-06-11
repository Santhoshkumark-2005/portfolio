import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiAward, FiCalendar, FiMaximize2, FiX, FiCheckCircle } from 'react-icons/fi';

const certificates = [
  {
    id: 1,
    title: 'First Prize – Project Expo',
    issuer: 'Regional Technical Exhibition',
    year: '2024',
    image: '/cert_expo.png',
    color: '#F59E0B',
    accent: '#FBBF24',
    emoji: '🏆',
    description: 'Awarded 1st place for designing and implementing an IoT-based Smart Wheelchair controlled by real-time hand gestures.',
  },
  {
    id: 2,
    title: 'National Level Hackathon',
    issuer: 'SRM University',
    year: '2024',
    image: '/cert_hackathon.png',
    color: '#3B82F6',
    accent: '#60A5FA',
    emoji: '💻',
    description: 'Collaborated in a high-intensity 36-hour hackathon, engineering a full-stack solution for predictive real-time telemetry.',
  },
  {
    id: 3,
    title: 'Java Certification (Competent)',
    issuer: 'HackerRank',
    year: '2024',
    image: '/cert_hackerrank.png',
    color: '#10B981',
    accent: '#34D399',
    emoji: '☕',
    description: 'Certified proficient in core Java, advanced object-oriented programming concepts, algorithms, and data structures.',
  },
  {
    id: 4,
    title: 'Cloud Computing (Elite Gold)',
    issuer: 'NPTEL / Swayam',
    year: '2024',
    image: '/cert_nptel.png',
    color: '#8B5CF6',
    accent: '#A78BFA',
    emoji: '☁️',
    description: 'Successfully completed an intensive academic course on cloud virtualization, distributed systems, and resource scheduling.',
  }
];

const Certificates = () => {
  const [selectedCert, setSelectedCert] = useState(null);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section id="certificates" style={{ padding: '120px 24px', position: 'relative', zIndex: 2 }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: 72 }}>
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="section-badge"
          >
            📜 Credentials
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontWeight: 800,
              fontSize: 'clamp(32px, 5vw, 56px)',
              color: 'white',
              lineHeight: 1.1,
              marginBottom: 16,
            }}
          >
            Certifications & <span className="gradient-text">Awards</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            style={{ color: '#64748B', fontSize: 17, maxWidth: 560, margin: '0 auto' }}
          >
            Recognitions, training courses, and competition awards validating my technical skills
          </motion.p>
        </div>

        {/* Grid Container */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: 28,
        }}>
          {certificates.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              onClick={() => setSelectedCert(cert)}
              style={{
                background: 'rgba(15, 23, 42, 0.65)',
                border: '1px solid rgba(255, 255, 255, 0.05)',
                borderRadius: 24,
                overflow: 'hidden',
                backdropFilter: 'blur(20px)',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative',
              }}
              className="cert-card"
            >
              {/* Image Preview */}
              <div style={{
                height: 180,
                position: 'relative',
                overflow: 'hidden',
                background: '#0B0F19',
              }}>
                <div style={{
                  position: 'absolute',
                  inset: 0,
                  background: `linear-gradient(180deg, transparent 40%, rgba(15,23,42,0.95))`,
                  zIndex: 2,
                }} />
                
                <img
                  src={cert.image}
                  alt={cert.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center',
                    transition: 'transform 0.5s ease',
                  }}
                  className="cert-img"
                />

                <div style={{
                  position: 'absolute',
                  top: 16,
                  right: 16,
                  zIndex: 3,
                  width: 36,
                  height: 36,
                  borderRadius: '50%',
                  background: 'rgba(15, 23, 42, 0.85)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  backdropFilter: 'blur(8px)',
                }}>
                  <FiMaximize2 size={16} />
                </div>

                <div style={{
                  position: 'absolute',
                  bottom: 16,
                  left: 20,
                  zIndex: 3,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                }}>
                  <span style={{
                    fontSize: 20,
                    filter: `drop-shadow(0 2px 8px ${cert.color}40)`
                  }}>{cert.emoji}</span>
                  <span style={{
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: 1,
                    color: cert.color,
                    background: `${cert.color}15`,
                    border: `1px solid ${cert.color}30`,
                    padding: '2px 10px',
                    borderRadius: 50,
                    textTransform: 'uppercase',
                  }}>
                    {cert.year}
                  </span>
                </div>
              </div>

              {/* Text details */}
              <div style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <h3 style={{
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontWeight: 700,
                  fontSize: 19,
                  color: 'white',
                  marginBottom: 6,
                  lineHeight: 1.3,
                }}>
                  {cert.title}
                </h3>
                <p style={{
                  color: cert.color,
                  fontSize: 14,
                  fontWeight: 600,
                  marginBottom: 12,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                }}>
                  <FiCheckCircle size={14} /> {cert.issuer}
                </p>
                <p style={{
                  color: '#64748B',
                  fontSize: 13.5,
                  lineHeight: 1.6,
                  margin: 0,
                }}>
                  {cert.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 99999,
              background: 'rgba(2, 6, 23, 0.92)',
              backdropFilter: 'blur(16px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 24,
            }}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: '100%',
                maxWidth: 820,
                background: '#0B0F19',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: 28,
                overflow: 'hidden',
                boxShadow: '0 25px 70px rgba(0,0,0,0.8)',
                position: 'relative',
              }}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedCert(null)}
                style={{
                  position: 'absolute',
                  top: 20,
                  right: 20,
                  width: 44,
                  height: 44,
                  borderRadius: '50%',
                  background: 'rgba(15, 23, 42, 0.85)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  cursor: 'pointer',
                  zIndex: 10,
                  transition: 'background 0.2s',
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(239, 68, 68, 0.2)'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(15, 23, 42, 0.85)'}
              >
                <FiX size={20} />
              </button>

              {/* Certificate Image Frame */}
              <div style={{
                position: 'relative',
                background: '#040711',
                padding: '24px 24px 0',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
              }}>
                <img
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  style={{
                    width: '100%',
                    maxHeight: 480,
                    objectFit: 'contain',
                    borderRadius: 16,
                    boxShadow: '0 10px 40px rgba(0,0,0,0.5)',
                    border: '1px solid rgba(255, 255, 255, 0.05)',
                  }}
                />
              </div>

              {/* Details Frame */}
              <div style={{ padding: '32px 32px 36px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                  <span style={{ fontSize: 24 }}>{selectedCert.emoji}</span>
                  <span style={{
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: 1.5,
                    color: selectedCert.color,
                    background: `${selectedCert.color}15`,
                    border: `1px solid ${selectedCert.color}30`,
                    padding: '4px 14px',
                    borderRadius: 50,
                  }}>
                    {selectedCert.year} CERTIFIED
                  </span>
                </div>
                
                <h3 style={{
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontWeight: 800,
                  fontSize: 26,
                  color: 'white',
                  marginBottom: 8,
                }}>
                  {selectedCert.title}
                </h3>
                
                <p style={{
                  color: selectedCert.color,
                  fontSize: 16,
                  fontWeight: 600,
                  marginBottom: 16,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                }}>
                  <FiAward size={18} /> {selectedCert.issuer}
                </p>
                
                <p style={{
                  color: '#94A3B8',
                  fontSize: 15,
                  lineHeight: 1.7,
                  margin: 0,
                }}>
                  {selectedCert.description}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .cert-card:hover .cert-img {
          transform: scale(1.08);
        }
      `}</style>
    </section>
  );
};

export default Certificates;
