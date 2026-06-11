import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  FiCode, FiDatabase, FiTool, FiGlobe,
  FiZap, FiLayers, FiArrowRight
} from 'react-icons/fi';

const services = [
  {
    icon: FiLayers,
    title: 'ERP Development',
    subtitle: 'Enterprise Solutions',
    description: 'Build comprehensive ERP systems — College, Hospital, Inventory management with role-based access, real-time dashboards, and enterprise-grade performance.',
    features: ['Custom Modules', 'Role-based Access', 'Real-time Dashboards', 'Database Design'],
    color: '#8B5CF6',
    gradient: 'linear-gradient(135deg, #8B5CF6, #6D28D9)',
    price: 'From ₹15,000',
  },
  {
    icon: FiCode,
    title: 'Web Development',
    subtitle: 'Full Stack Solutions',
    description: 'Design and develop modern, responsive web applications using React.js frontend and Node.js/Express backend with MySQL database integration.',
    features: ['React.js Frontend', 'Node.js Backend', 'REST APIs', 'Mobile Responsive'],
    color: '#06B6D4',
    gradient: 'linear-gradient(135deg, #06B6D4, #0284C7)',
    price: 'From ₹8,000',
  },
  {
    icon: FiTool,
    title: 'Bug Fixing',
    subtitle: 'Code Debugging',
    description: 'Expert debugging and troubleshooting for web applications. Quick turnaround, clean fixes, and detailed explanations of what went wrong.',
    features: ['Quick Turnaround', 'Clean Solutions', 'Code Review', 'Documentation'],
    color: '#F59E0B',
    gradient: 'linear-gradient(135deg, #F59E0B, #D97706)',
    price: 'From ₹500',
  },
  {
    icon: FiDatabase,
    title: 'Database Design',
    subtitle: 'Data Architecture',
    description: 'Design optimized, scalable database schemas for MySQL and MongoDB. Includes indexing strategies, query optimization, and data migration.',
    features: ['Schema Design', 'Query Optimization', 'Data Migration', 'Indexing'],
    color: '#EC4899',
    gradient: 'linear-gradient(135deg, #EC4899, #BE185D)',
    price: 'From ₹3,000',
  },
  {
    icon: FiGlobe,
    title: 'Freelance Projects',
    subtitle: 'End-to-End Delivery',
    description: 'Complete freelance development projects from concept to deployment. Includes planning, design, development, testing, and launch support.',
    features: ['Full Project Lifecycle', 'Regular Updates', 'Post-launch Support', 'Documentation'],
    color: '#10B981',
    gradient: 'linear-gradient(135deg, #10B981, #059669)',
    price: 'Custom Quote',
  },
  {
    icon: FiZap,
    title: 'Performance Optimization',
    subtitle: 'Speed & Efficiency',
    description: 'Optimize your existing web applications for maximum performance. Reduce load times, improve Core Web Vitals, and enhance user experience.',
    features: ['Core Web Vitals', 'Load Time Reduction', 'Code Splitting', 'Caching Strategy'],
    color: '#3B82F6',
    gradient: 'linear-gradient(135deg, #3B82F6, #1D4ED8)',
    price: 'From ₹2,000',
  },
];

const ServiceCard = ({ service, index }) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.08 }}
      whileHover={{ scale: 1.03, y: -8 }}
      style={{
        background: 'rgba(15,23,42,0.7)',
        border: `1px solid ${service.color}20`,
        borderRadius: 24,
        padding: '32px 28px',
        backdropFilter: 'blur(20px)',
        cursor: 'default',
        position: 'relative',
        overflow: 'hidden',
        transition: 'all 0.3s ease',
        height: '100%',
      }}
      whileHover={{
        borderColor: `${service.color}50`,
        boxShadow: `0 20px 60px ${service.color}20`,
      }}
    >
      {/* BG glow */}
      <div style={{
        position: 'absolute', inset: 0,
        background: `radial-gradient(circle at 0% 0%, ${service.color}08, transparent 50%)`,
        pointerEvents: 'none',
      }} />

      {/* Icon */}
      <motion.div
        whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
        transition={{ duration: 0.4 }}
        style={{
          width: 64, height: 64, borderRadius: 18,
          background: service.gradient,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          marginBottom: 20,
          boxShadow: `0 12px 30px ${service.color}40`,
        }}
      >
        <service.icon size={28} color="white" />
      </motion.div>

      {/* Badge */}
      <span style={{
        fontSize: 10, fontWeight: 700, letterSpacing: 2,
        color: service.color, textTransform: 'uppercase',
      }}>
        {service.subtitle}
      </span>

      <h3 style={{
        fontFamily: 'Space Grotesk, sans-serif',
        fontWeight: 700, fontSize: 20, color: 'white',
        marginTop: 6, marginBottom: 12,
      }}>
        {service.title}
      </h3>

      <p style={{ color: '#64748B', fontSize: 14, lineHeight: 1.7, marginBottom: 20 }}>
        {service.description}
      </p>

      {/* Features */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 24 }}>
        {service.features.map((f) => (
          <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{
              width: 6, height: 6, borderRadius: '50%',
              background: service.color,
              boxShadow: `0 0 8px ${service.color}`,
              flexShrink: 0,
            }} />
            <span style={{ fontSize: 13, color: '#94A3B8' }}>{f}</span>
          </div>
        ))}
      </div>

      {/* Price & CTA */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '14px 18px',
        background: `${service.color}08`,
        borderRadius: 12,
        border: `1px solid ${service.color}20`,
      }}>
        <span style={{ fontSize: 14, fontWeight: 700, color: service.color }}>
          {service.price}
        </span>
        <motion.div
          whileHover={{ x: 4 }}
          style={{ color: service.color, display: 'flex', alignItems: 'center', gap: 4, fontSize: 13, fontWeight: 600 }}
        >
          Get Started <FiArrowRight size={14} />
        </motion.div>
      </div>
    </motion.div>
  );
};

const Services = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section id="services" style={{ padding: '120px 24px', position: 'relative', zIndex: 2 }}>
      <div style={{
        position: 'absolute', bottom: '10%', left: '-5%',
        width: 400, height: 400,
        background: 'radial-gradient(circle, rgba(245,158,11,0.05), transparent)',
        borderRadius: '50%', pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 72 }}>
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="section-badge"
          >
            🛠️ Services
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
            What I <span className="gradient-text">Offer</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            style={{ color: '#64748B', fontSize: 17, maxWidth: 560, margin: '0 auto' }}
          >
            Premium development services tailored to your business needs
          </motion.p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: 24,
        }}>
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
