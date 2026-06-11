import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiGithub, FiExternalLink, FiArrowRight } from 'react-icons/fi';
import { FaReact, FaNodeJs, FaPython } from 'react-icons/fa';
import { SiExpress, SiMysql, SiJavascript, SiMongodb, SiHtml5 } from 'react-icons/si';

const techIcons = {
  'React.js': { icon: FaReact, color: '#61DAFB' },
  'Node.js': { icon: FaNodeJs, color: '#68A063' },
  'Express.js': { icon: SiExpress, color: '#E2E8F0' },
  'MySQL': { icon: SiMysql, color: '#00618A' },
  'JavaScript': { icon: SiJavascript, color: '#F7DF1E' },
  'Python': { icon: FaPython, color: '#FFD43B' },
  'MongoDB': { icon: SiMongodb, color: '#4DB33D' },
  'HTML/CSS': { icon: SiHtml5, color: '#E44D26' },
};

const projects = [
  {
    id: 1,
    title: 'AI Deepfake Detector',
    category: 'Artificial Intelligence',
    description: 'Advanced final year project designed to detect synthetic media. Analyzes facial cues, lip-sync anomalies, and speech frequency irregularities to verify if an audio or video is AI-generated.',
    tech: ['Python', 'React.js', 'Node.js', 'MongoDB'],
    color: '#EC4899',
    accent: '#F472B6',
    emoji: '🔍',
    badge: 'FINAL YEAR PROJECT',
    stats: ['98.4% Accuracy', 'Real-time Scan', 'Audio & Video'],
    github: 'https://github.com/Santhoshkumark-2005',
    live: '#',
    image: '/project_deepfake.png',
  },
  {
    id: 2,
    title: 'College ERP System',
    category: 'Enterprise',
    description: 'A comprehensive full-stack College ERP system managing academics, hostel, examinations, attendance, fee payments, library, and placement modules. Built for 1000+ concurrent users.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MySQL'],
    color: '#8B5CF6',
    accent: '#A78BFA',
    emoji: '🎓',
    badge: 'FLAGSHIP PRODUCT',
    stats: ['10+ Modules', '1000+ Users', 'Real-time'],
    github: 'https://github.com/Santhoshkumark-2005',
    live: '#',
    image: '/project_erp.png',
  },
  {
    id: 3,
    title: 'TaskFlow Manager',
    category: 'Productivity / SaaS',
    description: 'A premium collaborative task management application featuring drag-and-drop Kanban boards, sprint analytics, real-time activity feeds, and automated deadline notifications.',
    tech: ['React.js', 'Node.js', 'MongoDB', 'Express.js'],
    color: '#10B981',
    accent: '#34D399',
    emoji: '📋',
    badge: 'FEATURED WEBSITE',
    stats: ['Kanban Boards', 'Sprint Tracking', 'Auth Secure'],
    github: 'https://github.com/Santhoshkumark-2005',
    live: '#',
    image: '/project_saas.png',
  },
  {
    id: 4,
    title: 'Neon Horizon Game',
    category: 'Game Dev',
    description: 'A high-performance cyberpunk arcade runner built directly on HTML5 Canvas, featuring custom physics engine, particle collision logic, dynamic scoreboard, and Web Audio retro tracks.',
    tech: ['JavaScript', 'HTML/CSS'],
    color: '#F59E0B',
    accent: '#FCD34D',
    emoji: '🕹️',
    badge: 'GAME DEVELOPMENT',
    stats: ['60 FPS Action', 'Canvas Physics', 'Audio Engine'],
    github: 'https://github.com/Santhoshkumark-2005',
    live: '#',
    image: '/project_game.png',
  },
  {
    id: 5,
    title: 'SkyCast Forecaster',
    category: 'Web Application',
    description: 'Real-time weather prediction platform integrated with multiple meteorological APIs. Features predictive analysis charts, global satellite maps, and animated weather micro-interactions.',
    tech: ['React.js', 'JavaScript', 'HTML/CSS'],
    color: '#06B6D4',
    accent: '#22D3EE',
    emoji: '🌤️',
    badge: 'WEATHER PREDICTION',
    stats: ['API Integration', 'Animated UI', 'Charts Engine'],
    github: 'https://github.com/Santhoshkumark-2005',
    live: '#',
    image: '/project_weather.png',
  },
  {
    id: 6,
    title: 'CricScore Calculator',
    category: 'Mobile / Web App',
    description: 'A comprehensive cricket statistics and live score tracking dashboard with predictive run-rate analysis, player performance charts, and session-by-session telemetry.',
    tech: ['React.js', 'JavaScript', 'HTML/CSS'],
    color: '#3B82F6',
    accent: '#60A5FA',
    emoji: '🏏',
    badge: 'SCORE CALCULATION',
    stats: ['Stats Engine', 'Interactive UI', 'Run-rate Calc'],
    github: 'https://github.com/Santhoshkumark-2005',
    live: '#',
    image: '/project_cricket.png',
  },
  {
    id: 7,
    title: 'CareSuite Hospital Portal',
    category: 'Healthcare',
    description: 'End-to-end hospital management platform covering patient registration, doctor scheduling, pharmacy billing, lab reports, and bed management for modern clinics.',
    tech: ['React.js', 'Node.js', 'MySQL', 'Express.js'],
    color: '#EF4444',
    accent: '#F87171',
    emoji: '🏥',
    badge: 'HEALTHCARE SYSTEM',
    stats: ['8+ Modules', 'HIPAA Ready', 'Analytics'],
    github: 'https://github.com/Santhoshkumark-2005',
    live: '#',
    image: '/project_hospital.png',
  }
];

const ProjectCard = ({ project, index }) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [hovered, setHovered] = useState(false);
  const cardRef = useRef(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-120, 120], [5, -5]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(mouseX, [-120, 120], [-5, 5]), { stiffness: 300, damping: 30 });

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };
  const handleMouseLeave = () => { mouseX.set(0); mouseY.set(0); setHovered(false); };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.08 }}
      style={{ perspective: 1200 }}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX, rotateY,
          background: 'rgba(15,23,42,0.65)',
          border: `1px solid ${project.color}18`,
          borderRadius: 24,
          overflow: 'hidden',
          backdropFilter: 'blur(20px)',
          cursor: 'default',
          height: '100%',
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
        }}
        whileHover={{
          borderColor: `${project.color}44`,
          boxShadow: `0 30px 80px ${project.color}15`,
          scale: 1.015,
        }}
        transition={{ duration: 0.3 }}
      >
        {/* Top color bar */}
        <div style={{
          height: 4,
          background: `linear-gradient(90deg, ${project.color}, ${project.accent})`,
          boxShadow: `0 0 15px ${project.color}60`,
        }} />

        {/* ── Visual App Mockup Preview Image ── */}
        <div style={{
          height: 165,
          background: `linear-gradient(135deg, ${project.color}10, ${project.accent}20)`,
          position: 'relative',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderBottom: '1px solid rgba(255,255,255,0.05)'
        }}>
          {/* Inner Glow */}
          <div style={{
            position: 'absolute',
            width: 100,
            height: 100,
            borderRadius: '50%',
            background: project.color,
            filter: 'blur(35px)',
            opacity: 0.25,
          }} />
          
          {/* Browser Window Mock */}
          <div style={{
            width: '85%',
            height: '82%',
            background: 'rgba(15, 23, 42, 0.82)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: '10px 10px 0 0',
            marginTop: 18,
            overflow: 'hidden',
            boxShadow: '0 8px 25px rgba(0,0,0,0.6)',
            display: 'flex',
            flexDirection: 'column',
            backdropFilter: 'blur(12px)',
          }}>
            {/* Top Bar */}
            <div style={{
              height: 22,
              background: 'rgba(255,255,255,0.02)',
              borderBottom: '1px solid rgba(255,255,255,0.04)',
              display: 'flex',
              alignItems: 'center',
              padding: '0 8px',
              gap: 5
            }}>
              <div style={{ width: 5, height: 5, borderRadius: '50%', background: '#EF4444' }} />
              <div style={{ width: 5, height: 5, borderRadius: '50%', background: '#F59E0B' }} />
              <div style={{ width: 5, height: 5, borderRadius: '50%', background: '#10B981' }} />
              <div style={{
                marginLeft: 8,
                height: 11,
                width: 90,
                background: 'rgba(255,255,255,0.04)',
                borderRadius: 3,
                fontSize: 7,
                color: '#64748B',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>santhosh.dev/{project.title.toLowerCase().replace(/ /g, '-')}</div>
            </div>
            {/* Viewport Image */}
            <div style={{
              flex: 1,
              width: '100%',
              height: '100%',
              overflow: 'hidden',
              position: 'relative',
              background: '#0B0F19'
            }}>
              <img 
                src={project.image} 
                alt={project.title}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'top center',
                  transition: 'transform 0.5s ease',
                }}
              />
            </div>
          </div>
        </div>

        {/* Header content area */}
        <div style={{
          padding: '24px 24px 18px',
          background: `radial-gradient(circle at 80% 20%, ${project.color}05, transparent 65%)`,
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
        }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <motion.div
                animate={hovered ? { rotate: [0, -8, 8, 0], scale: [1, 1.08, 1] } : {}}
                transition={{ duration: 0.5 }}
                style={{
                  width: 46, height: 46, borderRadius: 12,
                  background: `${project.color}12`,
                  border: `1px solid ${project.color}25`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 22,
                }}
              >
                {project.emoji}
              </motion.div>
              <div>
                <span style={{
                  fontSize: 9, fontWeight: 700, letterSpacing: 1.5,
                  color: project.color, textTransform: 'uppercase',
                }}>
                  {project.badge}
                </span>
                <h3 style={{
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontWeight: 700, fontSize: 16, color: 'white',
                  marginTop: 1,
                }}>
                  {project.title}
                </h3>
              </div>
            </div>
            <span style={{
              padding: '3px 10px', borderRadius: 50,
              background: `${project.color}12`,
              border: `1px solid ${project.color}25`,
              fontSize: 10, color: project.color, fontWeight: 600,
            }}>
              {project.category}
            </span>
          </div>

          <p style={{ color: '#64748B', fontSize: 13.5, lineHeight: 1.6, marginBottom: 16, flex: 1 }}>
            {project.description}
          </p>

          {/* Stats */}
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
            {project.stats.map((stat) => (
              <span key={stat} style={{
                padding: '3px 10px',
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.05)',
                borderRadius: 50,
                fontSize: 10, color: '#94A3B8',
              }}>
                ✓ {stat}
              </span>
            ))}
          </div>

          {/* Tech stack */}
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 20 }}>
            {project.tech.map((t) => {
              const tc = techIcons[t];
              return (
                <div key={t} style={{
                  display: 'flex', alignItems: 'center', gap: 5,
                  padding: '4px 10px',
                  background: tc ? `${tc.color}08` : 'rgba(139,92,246,0.08)',
                  border: `1px solid ${tc ? tc.color : '#8B5CF6'}20`,
                  borderRadius: 50,
                  fontSize: 11, fontWeight: 600,
                  color: tc ? tc.color : '#A78BFA',
                }}>
                  {tc && <tc.icon size={11} />}
                  {t}
                </div>
              );
            })}
          </div>

          {/* Buttons */}
          <div style={{ display: 'flex', gap: 10, marginTop: 'auto' }}>
            <motion.a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              style={{
                display: 'flex', alignItems: 'center', gap: 6,
                padding: '8px 16px',
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: 8,
                color: '#E2E8F0',
                fontSize: 12, fontWeight: 600,
                textDecoration: 'none',
                transition: 'all 0.3s ease',
              }}
            >
              <FiGithub size={14} /> Code
            </motion.a>
            <motion.a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              style={{
                display: 'flex', alignItems: 'center', gap: 6,
                padding: '8px 16px',
                background: `linear-gradient(135deg, ${project.color}, ${project.accent})`,
                borderRadius: 8,
                color: 'white',
                fontSize: 12, fontWeight: 600,
                textDecoration: 'none',
                boxShadow: `0 8px 20px ${project.color}20`,
                flex: 1,
                justifyContent: 'center',
              }}
            >
              <FiExternalLink size={14} /> Live Demo
            </motion.a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Projects = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section id="projects" style={{ padding: '120px 24px', position: 'relative', zIndex: 2 }}>
      <div style={{
        position: 'absolute', top: '30%', right: '-5%',
        width: 500, height: 500,
        background: 'radial-gradient(circle, rgba(6,182,212,0.05), transparent)',
        borderRadius: '50%', pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 60 }}>
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="section-badge"
          >
            🚀 My Projects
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
            Featured <span className="gradient-text">Work</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            style={{ color: '#64748B', fontSize: 16, maxWidth: 560, margin: '0 auto' }}
          >
            Real-world enterprise solutions and web applications crafted with precision
          </motion.p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
          gap: 28,
        }}>
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          style={{ textAlign: 'center', marginTop: 56 }}
        >
          <motion.a
            href="https://github.com/Santhoshkumark-2005"
            target="_blank"
            whileHover={{ scale: 1.05, boxShadow: '0 20px 50px rgba(139,92,246,0.3)' }}
            whileTap={{ scale: 0.97 }}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 12,
              padding: '16px 36px',
              background: 'rgba(139,92,246,0.1)',
              border: '2px solid rgba(139,92,246,0.4)',
              borderRadius: 50,
              color: '#A78BFA',
              fontSize: 15, fontWeight: 700,
              textDecoration: 'none',
              backdropFilter: 'blur(10px)',
            }}
          >
            <FiGithub size={20} />
            View All Projects on GitHub
            <FiArrowRight size={18} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
