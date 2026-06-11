import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  FaReact, FaNodeJs, FaHtml5, FaCss3Alt,
  FaGitAlt, FaGithub, FaPython, FaJava,
  FaDocker, FaAws
} from 'react-icons/fa';
import {
  SiExpress, SiMysql, SiJavascript, SiPostman,
  SiTailwindcss, SiMongodb, SiVite, SiTypescript,
  SiNextdotjs, SiRedux, SiGraphql
} from 'react-icons/si';

const skills = [
  { name: 'React.js', icon: FaReact, level: 88, color: '#61DAFB', category: 'Frontend' },
  { name: 'Next.js', icon: SiNextdotjs, level: 82, color: '#FFFFFF', category: 'Frontend' },
  { name: 'Node.js', icon: FaNodeJs, level: 82, color: '#68A063', category: 'Backend' },
  { name: 'Express.js', icon: SiExpress, level: 80, color: '#E2E8F0', category: 'Backend' },
  { name: 'JavaScript', icon: SiJavascript, level: 90, color: '#F7DF1E', category: 'Language' },
  { name: 'TypeScript', icon: SiTypescript, level: 75, color: '#3178C6', category: 'Language' },
  { name: 'MySQL', icon: SiMysql, level: 78, color: '#00618A', category: 'Database' },
  { name: 'MongoDB', icon: SiMongodb, level: 60, color: '#4DB33D', category: 'Database' },
  { name: 'HTML5', icon: FaHtml5, level: 95, color: '#E44D26', category: 'Frontend' },
  { name: 'CSS3', icon: FaCss3Alt, level: 90, color: '#1572B6', category: 'Frontend' },
  { name: 'Tailwind CSS', icon: SiTailwindcss, level: 85, color: '#38BDF8', category: 'Frontend' },
  { name: 'Python', icon: FaPython, level: 70, color: '#FFD43B', category: 'Language' },
  { name: 'Java', icon: FaJava, level: 65, color: '#F89820', category: 'Language' },
  { name: 'Docker', icon: FaDocker, level: 68, color: '#2496ED', category: 'Tools' },
  { name: 'AWS', icon: FaAws, level: 60, color: '#FF9900', category: 'Tools' },
  { name: 'Redux', icon: SiRedux, level: 78, color: '#764ABC', category: 'Frontend' },
  { name: 'GraphQL', icon: SiGraphql, level: 70, color: '#E10098', category: 'Backend' },
  { name: 'Git', icon: FaGitAlt, level: 80, color: '#F05032', category: 'Tools' },
];

const CircularProgress = ({ level, color, size = 80 }) => {
  const [ref, inView] = useInView({ triggerOnce: true });
  const radius = (size - 12) / 2;
  const circumference = 2 * Math.PI * radius;

  return (
    <div ref={ref} style={{ position: 'relative', width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={6} />
        <motion.circle
          cx={size / 2} cy={size / 2} r={radius}
          fill="none" stroke={color} strokeWidth={6}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={inView ? { strokeDashoffset: circumference - (level / 100) * circumference } : {}}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          style={{ filter: `drop-shadow(0 0 6px ${color}80)` }}
        />
      </svg>
      <div style={{
        position: 'absolute', inset: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 13, fontWeight: 700, color: 'white',
        fontFamily: 'Space Grotesk, sans-serif',
      }}>
        {inView ? (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {level}%
          </motion.span>
        ) : '0%'}
      </div>
    </div>
  );
};



const SkillCard3D = ({ skill, index, total }) => {
  const angle = index * (360 / total);
  return (
    <div style={{
      position: 'absolute',
      left: '50%',
      top: '50%',
      width: 190,
      height: 90,
      marginLeft: -95,
      marginTop: -45,
      transform: `rotateY(${angle}deg) translateZ(620px)`,
      transformStyle: 'preserve-3d',
      backfaceVisibility: 'visible',
      '--angle': `${angle}deg`,
      '--skill-color': skill.color,
      '--skill-glow': `${skill.color}35`,
    }}
    className="skill-3d-item"
    >
      <div style={{
        width: '100%',
        height: '100%',
        background: 'rgba(15,23,42,0.85)',
        border: `1px solid ${skill.color}22`,
        borderRadius: 16,
        padding: '12px 16px',
        backdropFilter: 'blur(20px)',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        boxShadow: `0 8px 25px rgba(0,0,0,0.5)`,
      }}
      className="inner-3d-card"
      >
        <div style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(circle at 0% 50%, ${skill.color}10, transparent 70%)`,
          pointerEvents: 'none',
        }} />

        {/* Left Side: Glowing Icon */}
        <div style={{
          fontSize: 28,
          color: skill.color,
          filter: `drop-shadow(0 0 8px ${skill.color}60)`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <skill.icon />
        </div>

        {/* Right Side: Info */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          textAlign: 'left',
          flex: 1,
        }}>
          <h4 style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontWeight: 700,
            fontSize: 14,
            color: 'white',
            margin: 0,
            lineHeight: 1.2,
          }}>
            {skill.name}
          </h4>
          <span style={{
            fontSize: 9,
            fontWeight: 600,
            color: skill.color,
            textTransform: 'uppercase',
            letterSpacing: 0.5,
            marginTop: 2,
          }}>
            {skill.category}
          </span>
        </div>

        {/* Circular Progress */}
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <CircularProgress level={skill.level} color={skill.color} size={36} />
        </div>
      </div>
    </div>
  );
};

const CylinderStyles = () => (
  <style>{`
    .cylinder-viewport {
      perspective: 1400px;
      width: 100%;
      height: 520px;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
      overflow: visible;
      margin: 32px 0;
    }
    .cylinder-container {
      width: 100%;
      height: 100%;
      position: relative;
      transform-style: preserve-3d;
      animation: rotateCylinder 45s linear infinite;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .cylinder-container:hover {
      animation-play-state: paused;
    }
    .skill-3d-item {
      transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), filter 0.4s ease;
    }
    .skill-3d-item:hover {
      transform: rotateY(var(--angle)) translateZ(660px) scale(1.08) !important;
      z-index: 100;
    }
    .skill-3d-item:hover .inner-3d-card {
      border-color: var(--skill-color) !important;
      box-shadow: 0 15px 40px var(--skill-glow) !important;
      background: rgba(15,23,42,0.95) !important;
    }
    .cylinder-text {
      position: absolute;
      left: 50%;
      top: 50%;
      transform: translate(-50%, -50%) translateZ(0);
      text-align: center;
      font-family: 'Space Grotesk', sans-serif;
      font-size: clamp(20px, 3.2vw, 28px);
      font-weight: 800;
      color: white;
      max-width: 580px;
      line-height: 1.35;
      text-shadow: 0 4px 25px rgba(0,0,0,0.9);
      pointer-events: none;
      z-index: 1;
      padding: 0 24px;
    }
    .cylinder-text span {
      background: linear-gradient(135deg, #A78BFA 0%, #EC4899 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      font-style: italic;
    }
    @keyframes rotateCylinder {
      0% { transform: rotateY(0deg) rotateX(-14deg); }
      100% { transform: rotateY(360deg) rotateX(-14deg); }
    }
  `}</style>
);

const Skills = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section id="skills" style={{ padding: '120px 24px', position: 'relative', zIndex: 2 }}>
      {/* Background decoration */}
      <div style={{
        position: 'absolute', top: '20%', left: '-10%',
        width: 400, height: 400,
        background: 'radial-gradient(circle, rgba(139,92,246,0.06), transparent)',
        borderRadius: '50%',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="section-badge"
          >
            ⚡ Technical Skills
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
            My <span className="gradient-text">Arsenal</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            style={{ color: '#64748B', fontSize: 17, maxWidth: 560, margin: '0 auto' }}
          >
            Technologies I use to craft premium digital experiences
          </motion.p>
        </div>

        {/* 3D Rotating Skills Cylinder */}
        <div className="cylinder-viewport">
          <CylinderStyles />
          <div className="cylinder-text">
            Santhosh Kumar's <br /><span>Skills & Tech Stack</span>
          </div>
          <div className="cylinder-container">
            {skills.map((skill, idx) => (
              <SkillCard3D
                key={skill.name}
                skill={skill}
                index={idx}
                total={skills.length}
              />
            ))}
          </div>
        </div>

        {/* Bottom banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          style={{
            marginTop: 64,
            background: 'rgba(15,23,42,0.6)',
            border: '1px solid rgba(139,92,246,0.2)',
            borderRadius: 24,
            padding: '32px 40px',
            backdropFilter: 'blur(20px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 24,
          }}
        >
          <div>
            <h4 style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: 20, color: 'white', marginBottom: 8 }}>
              Always Learning & Growing
            </h4>
            <p style={{ color: '#64748B', fontSize: 14 }}>
              Continuously expanding my skillset with modern technologies
            </p>
          </div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            {['TypeScript', 'Next.js', 'Docker', 'AWS', 'GraphQL', 'Three.js', 'PostgreSQL', 'Framer Motion', 'Redis', 'WebSockets', 'Kubernetes'].map((tech) => (
              <span key={tech} style={{
                padding: '6px 14px',
                background: 'rgba(139,92,246,0.1)',
                border: '1px solid rgba(139,92,246,0.2)',
                borderRadius: 50,
                fontSize: 12,
                color: '#A78BFA',
                fontWeight: 600,
              }}>
                📚 {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
