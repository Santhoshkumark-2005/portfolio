import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiChevronLeft, FiChevronRight, FiStar } from 'react-icons/fi';

const testimonials = [
  {
    name: 'Arjun Sharma',
    role: 'Startup Founder',
    company: 'TechVentures India',
    review: 'Santhosh delivered an incredible ERP system for our company. His attention to detail, clean code, and ability to understand complex business requirements is exceptional. The project was completed ahead of schedule.',
    rating: 5,
    avatar: '👨‍💼',
    color: '#8B5CF6',
  },
  {
    name: 'Priya Krishnamurthy',
    role: 'Hospital Administrator',
    company: 'MedCare Clinic',
    review: 'The hospital management system Santhosh built for us has transformed our operations. Patient management, billing, and reporting are now seamless. Highly professional and responsive throughout the project.',
    rating: 5,
    avatar: '👩‍⚕️',
    color: '#06B6D4',
  },
  {
    name: 'Rajesh Patel',
    role: 'E-Commerce Manager',
    company: 'FurnitureCo',
    review: 'Outstanding work on our furniture e-commerce platform! The UI is stunning, performance is excellent, and the admin panel makes inventory management effortless. Santhosh is a true professional.',
    rating: 5,
    avatar: '🧑‍💻',
    color: '#F59E0B',
  },
  {
    name: 'Divya Nair',
    role: 'Development Lead',
    company: 'SoftSolutions',
    review: 'Santhosh fixed critical bugs in our production system within hours. His debugging skills are extraordinary and his code explanations helped our team understand the root causes. Will definitely hire again!',
    rating: 5,
    avatar: '👩‍💻',
    color: '#EC4899',
  },
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const goTo = (i) => {
    setDirection(i > current ? 1 : -1);
    setCurrent(i);
  };

  const prev = () => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const next = () => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % testimonials.length);
  };

  const t = testimonials[current];

  return (
    <section id="testimonials" style={{ padding: '120px 24px', position: 'relative', zIndex: 2 }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 72 }}>
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="section-badge"
          >
            ⭐ Testimonials
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontWeight: 800, fontSize: 'clamp(32px, 5vw, 56px)',
              color: 'white', lineHeight: 1.1, marginBottom: 16,
            }}
          >
            Client <span className="gradient-text">Reviews</span>
          </motion.h2>
        </div>

        {/* Main testimonial card */}
        <div style={{ position: 'relative', minHeight: 320 }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: direction * 80 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -80 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              style={{
                background: 'rgba(15,23,42,0.8)',
                border: `1px solid ${t.color}25`,
                borderRadius: 28,
                padding: '48px 48px',
                backdropFilter: 'blur(30px)',
                position: 'relative',
                overflow: 'hidden',
                boxShadow: `0 30px 80px ${t.color}15`,
              }}
            >
              {/* BG glow */}
              <div style={{
                position: 'absolute', inset: 0,
                background: `radial-gradient(circle at 0% 0%, ${t.color}08, transparent 50%)`,
                pointerEvents: 'none',
              }} />

              {/* Quote icon */}
              <div style={{
                fontSize: 80, lineHeight: 1,
                position: 'absolute', top: 20, right: 40,
                color: `${t.color}20`,
                fontFamily: 'Georgia, serif',
                fontWeight: 900,
              }}>
                "
              </div>

              {/* Stars */}
              <div style={{ display: 'flex', gap: 4, marginBottom: 24 }}>
                {Array.from({ length: t.rating }).map((_, i) => (
                  <FiStar key={i} size={18} color="#F59E0B" fill="#F59E0B" />
                ))}
              </div>

              {/* Review text */}
              <p style={{
                color: '#CBD5E1',
                fontSize: 'clamp(15px, 2vw, 18px)',
                lineHeight: 1.8,
                marginBottom: 32,
                fontStyle: 'italic',
                position: 'relative', zIndex: 1,
              }}>
                "{t.review}"
              </p>

              {/* Author */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <div style={{
                  width: 56, height: 56, borderRadius: '50%',
                  background: `linear-gradient(135deg, ${t.color}, ${t.color}80)`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 28,
                  boxShadow: `0 0 20px ${t.color}40`,
                }}>
                  {t.avatar}
                </div>
                <div>
                  <h4 style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: 16, color: 'white' }}>
                    {t.name}
                  </h4>
                  <p style={{ color: t.color, fontSize: 13, fontWeight: 600 }}>
                    {t.role} · {t.company}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, marginTop: 36 }}>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={prev}
            style={{
              width: 44, height: 44,
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.1)',
              color: '#94A3B8',
              cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          >
            <FiChevronLeft size={20} />
          </motion.button>

          {/* Dots */}
          <div style={{ display: 'flex', gap: 8 }}>
            {testimonials.map((_, i) => (
              <motion.div
                key={i}
                onClick={() => goTo(i)}
                animate={{
                  width: i === current ? 32 : 8,
                  background: i === current ? testimonials[current].color : 'rgba(255,255,255,0.15)',
                }}
                transition={{ duration: 0.3 }}
                style={{
                  height: 8, borderRadius: 4, cursor: 'pointer',
                }}
              />
            ))}
          </div>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={next}
            style={{
              width: 44, height: 44,
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.1)',
              color: '#94A3B8',
              cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          >
            <FiChevronRight size={20} />
          </motion.button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
