import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  FiUser, FiCode, FiDatabase, FiCpu,
  FiAward, FiTrendingUp, FiDownload, FiEye
} from 'react-icons/fi';

const stats = [
  { value: 5, suffix: '+', label: 'Projects Completed', icon: FiCode },
  { value: 2, suffix: '+', label: 'Years Experience', icon: FiTrendingUp },
  { value: 6, suffix: '+', label: 'Technologies', icon: FiCpu },
  { value: 100, suffix: '%', label: 'Client Satisfaction', icon: FiAward },
];

const AnimatedNumber = ({ value, suffix, inView }) => {
  const [displayed, setDisplayed] = useState(0);
  React.useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = value / 60;
    const timer = setInterval(() => {
      start += step;
      if (start >= value) {
        setDisplayed(value);
        clearInterval(timer);
      } else {
        setDisplayed(Math.floor(start));
      }
    }, 30);
    return () => clearInterval(timer);
  }, [inView, value]);

  return <span>{displayed}{suffix}</span>;
};

const StatCard = ({ stat, index }) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ scale: 1.05, y: -4 }}
      style={{
        background: 'rgba(15,23,42,0.6)',
        border: '1px solid rgba(139,92,246,0.15)',
        borderRadius: 20,
        padding: '28px 24px',
        textAlign: 'center',
        backdropFilter: 'blur(20px)',
        cursor: 'default',
      }}
    >
      <stat.icon size={28} color="#8B5CF6" style={{ marginBottom: 12 }} />
      <div style={{
        fontFamily: 'Space Grotesk, sans-serif',
        fontWeight: 800, fontSize: 42,
        background: 'linear-gradient(135deg, #8B5CF6, #06B6D4)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        lineHeight: 1,
      }}>
        <AnimatedNumber value={stat.value} suffix={stat.suffix} inView={inView} />
      </div>
      <div style={{ color: '#64748B', fontSize: 13, marginTop: 8, fontWeight: 500 }}>
        {stat.label}
      </div>
    </motion.div>
  );
};

const About = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="about" style={{ padding: '120px 24px', position: 'relative', zIndex: 2 }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>

        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: 72 }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            ref={ref}
            className="section-badge"
          >
            ✦ About Me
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
            Who I <span className="gradient-text">Am</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            style={{ color: '#64748B', fontSize: 17, maxWidth: 560, margin: '0 auto' }}
          >
            A passionate developer building digital experiences that make a difference.
          </motion.p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 48,
          alignItems: 'center',
        }}>
          {/* Left – Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            style={{ display: 'flex', justifyContent: 'center' }}
          >
            <div style={{ position: 'relative', width: 300 }}>
              <div className="animated-border" style={{ borderRadius: 24 }}>
                <div style={{
                  background: 'rgba(15,23,42,0.9)',
                  borderRadius: 22,
                  padding: 28,
                  textAlign: 'center',
                  position: 'relative',
                  overflow: 'hidden',
                }}>
                  <div style={{
                    position: 'absolute', inset: 0,
                    background: 'radial-gradient(circle at 50% 0%, rgba(139,92,246,0.15), transparent 60%)',
                    pointerEvents: 'none',
                  }} />

                  {/* Photo */}
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                    style={{
                      width: 130, height: 130,
                      borderRadius: '50%',
                      margin: '0 auto 20px',
                      position: 'relative',
                      boxShadow: '0 0 40px rgba(139,92,246,0.5)',
                    }}
                  >
                    {/* Outer glow ring */}
                    <div style={{
                      position: 'absolute', inset: -4,
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, #8B5CF6, #06B6D4)',
                      zIndex: 0,
                    }} />
                    <img
                      src="/santhosh.png"
                      alt="Santhosh Kumar K"
                      style={{
                        width: '100%', height: '100%',
                        borderRadius: '50%',
                        objectFit: 'cover',
                        objectPosition: 'top center',
                        position: 'relative', zIndex: 1,
                        border: '3px solid #050505',
                      }}
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.parentNode.innerHTML = `<div style="width:100%;height:100%;border-radius:50%;background:linear-gradient(135deg,#8B5CF6,#06B6D4);display:flex;align-items:center;justify-content:center;font-size:48px;font-weight:700;color:white;position:relative;z-index:1;">SK</div>`;
                      }}
                    />
                  </motion.div>

                  <h3 style={{
                    fontFamily: 'Space Grotesk, sans-serif',
                    fontWeight: 700, fontSize: 20,
                    color: 'white', marginBottom: 6,
                  }}>
                    Santhosh Kumar K
                  </h3>
                  <p style={{ color: '#8B5CF6', fontWeight: 600, fontSize: 13, marginBottom: 18, letterSpacing: 1 }}>
                    Full Stack Developer
                  </p>

                  {[
                    { icon: FiUser, text: 'Available for Work' },
                    { icon: FiDatabase, text: 'ERP Specialist' },
                    { icon: FiCode, text: 'React & Node.js Expert' },
                  ].map(({ icon: Icon, text }) => (
                    <div key={text} style={{
                      display: 'flex', alignItems: 'center', gap: 10,
                      padding: '10px 14px',
                      background: 'rgba(139,92,246,0.08)',
                      borderRadius: 10,
                      border: '1px solid rgba(139,92,246,0.15)',
                      marginBottom: 8,
                      textAlign: 'left',
                    }}>
                      <Icon size={16} color="#8B5CF6" />
                      <span style={{ fontSize: 13, color: '#94A3B8' }}>{text}</span>
                    </div>
                  ))}

                  {/* Resume View Button */}
                  <motion.a
                    href="/Santhosh%20Kumar.K_Resume%20(1).pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.04, boxShadow: '0 12px 30px rgba(6,182,212,0.3)' }}
                    whileTap={{ scale: 0.97 }}
                    style={{
                      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                      padding: '12px 20px',
                      background: 'rgba(255,255,255,0.03)',
                      border: '1px solid rgba(6,182,212,0.5)',
                      borderRadius: 12,
                      color: '#06B6D4',
                      fontSize: 13, fontWeight: 700,
                      textDecoration: 'none',
                      marginTop: 8,
                      backdropFilter: 'blur(10px)',
                    }}
                  >
                    <FiEye size={15} />
                    View Resume
                  </motion.a>

                  {/* Resume Download Button */}
                  <motion.a
                    href="/Santhosh%20Kumar.K_Resume%20(1).pdf"
                    download="Santhosh_Kumar_K_Resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.04, boxShadow: '0 12px 30px rgba(245,158,11,0.4)' }}
                    whileTap={{ scale: 0.97 }}
                    style={{
                      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                      padding: '12px 20px',
                      background: 'linear-gradient(135deg, #F59E0B, #EF4444)',
                      borderRadius: 12,
                      color: 'white',
                      fontSize: 13, fontWeight: 700,
                      textDecoration: 'none',
                      marginTop: 8,
                      position: 'relative',
                      overflow: 'hidden',
                    }}
                  >
                    <motion.div
                      animate={{ y: [0, 3, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <FiDownload size={15} />
                    </motion.div>
                    Download Resume
                    <motion.div
                      animate={{ x: ['-100%', '200%'] }}
                      transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 1.5 }}
                      style={{
                        position: 'absolute', top: 0, left: 0,
                        width: '40%', height: '100%',
                        background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.25), transparent)',
                        transform: 'skewX(-20deg)',
                      }}
                    />
                  </motion.a>
                </div>
              </div>

              <motion.div
                animate={{ rotate: [0, 5, -5, 0], scale: [1, 1.05, 1] }}
                transition={{ duration: 4, repeat: Infinity }}
                style={{
                  position: 'absolute', top: -16, right: -16,
                  background: 'linear-gradient(135deg, #F59E0B, #EF4444)',
                  borderRadius: 50, padding: '8px 16px',
                  fontSize: 12, fontWeight: 700, color: 'white',
                  boxShadow: '0 8px 24px rgba(245,158,11,0.4)',
                  whiteSpace: 'nowrap',
                }}
              >
                🔥 Open to Work
              </motion.div>
            </div>
          </motion.div>

          {/* Right – Content */}
          <div>
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
              style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontWeight: 700, fontSize: 28,
                color: 'white', marginBottom: 16,
              }}
            >
              Building the future,{' '}
              <span className="gradient-text-cyan">one line at a time</span>
            </motion.h3>

            {[
              "I'm a passionate Full Stack Developer from Coimbatore, India, with a strong foundation in both frontend and backend technologies. I specialize in building enterprise-grade web applications and ERP systems.",
              "Currently pursuing my B.Tech at Nandha College of Technology, I completed an internship at Accent Techno Soft, where I gained hands-on experience with Python Django, React, and database management.",
              "I thrive at the intersection of elegant design and robust engineering, delivering solutions that are both visually stunning and technically sound.",
            ].map((text, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.2 + i * 0.15 }}
                style={{ color: '#64748B', lineHeight: 1.8, marginBottom: 16, fontSize: 15 }}
              >
                {text}
              </motion.p>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.6 }}
              style={{ marginTop: 32 }}
            >
              {[
                { year: '2022 – 2026', title: 'B.Tech – Nandha College of Technology', sub: 'CGPA: 7.8/10', color: '#8B5CF6' },
                { year: '2023 – 2024', title: 'Full Stack Python Intern – Accent Techno Soft', sub: 'Coimbatore, Tamil Nadu', color: '#06B6D4' },
                { year: '2011 – 2022', title: 'SENGUNTHAR HR SEC SCHOOL', sub: 'Percentage: 75%', color: '#F59E0B' },
              ].map((item, i) => (
                <div key={i} style={{
                  display: 'flex', gap: 16, marginBottom: 16,
                  padding: '16px 20px',
                  background: 'rgba(15,23,42,0.5)',
                  borderRadius: 14,
                  border: `1px solid ${item.color}22`,
                  backdropFilter: 'blur(10px)',
                }}>
                  <div style={{
                    width: 4, borderRadius: 4,
                    background: item.color,
                    boxShadow: `0 0 12px ${item.color}`,
                    flexShrink: 0,
                    minHeight: 40,
                  }} />
                  <div>
                    <div style={{ fontSize: 11, color: item.color, fontWeight: 600, letterSpacing: 1, marginBottom: 4 }}>
                      {item.year}
                    </div>
                    <div style={{ fontWeight: 600, color: 'white', fontSize: 14, marginBottom: 2 }}>{item.title}</div>
                    <div style={{ color: '#64748B', fontSize: 13 }}>{item.sub}</div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Stats */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: 20,
          marginTop: 80,
        }}>
          {stats.map((stat, i) => (
            <StatCard key={i} stat={stat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
