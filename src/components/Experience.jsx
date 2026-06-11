import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiBriefcase, FiAward, FiStar } from 'react-icons/fi';

const timeline = [
  {
    type: 'work',
    icon: FiBriefcase,
    year: '2024',
    title: 'Web Developer Intern',
    company: 'Searchfirst Technology Private Limited',
    location: 'Erode, Tamil Nadu',
    description: 'Designed and engineered responsive frontend components and business web interfaces. Collaborated with senior developers on building client sites using modern JavaScript and React frameworks.',
    highlights: ['React Development', 'Responsive Design', 'API Integration', 'Erode Office'],
    color: '#06B6D4',
  },
  {
    type: 'work',
    icon: FiBriefcase,
    year: '2024',
    title: 'Strategy & Solutions Intern',
    company: 'Crescent Moon Consulting Services',
    location: 'Erode, Tamil Nadu',
    description: 'Analyzed enterprise software requirements, worked on system integration flows, and consulted on software architectures for regional businesses.',
    highlights: ['Systems Integration', 'Enterprise Consulting', 'Client Solutions', 'Erode Office'],
    color: '#F59E0B',
  },
  {
    type: 'work',
    icon: FiBriefcase,
    year: '2023 – 2024',
    title: 'Full Stack Python Developer Intern',
    company: 'Accent Techno Soft',
    location: 'Coimbatore, Tamil Nadu',
    description: 'Completed a full-stack Python development internship. Worked with Django, React, and MySQL. Built and optimized web applications following industry best practices.',
    highlights: ['Django REST APIs', 'React.js Frontend', 'MySQL Database', 'Team Collaboration'],
    color: '#8B5CF6',
  },
  {
    type: 'work',
    icon: FiBriefcase,
    year: '2023',
    title: 'Technical Training Intern',
    company: 'Six Phrase',
    location: 'Coimbatore, Tamil Nadu',
    description: 'Underwent professional engineering training in data structures, algorithms, Java programming, and relational database systems.',
    highlights: ['Data Structures', 'Java Programming', 'Problem Solving', 'Aptitude Training'],
    color: '#EC4899',
  },
  {
    type: 'education',
    icon: FiAward,
    year: '2022 – 2026',
    title: 'B.Tech – Computer Science & Engineering',
    company: 'Nandha College of Technology',
    location: 'Tamil Nadu, India',
    description: 'Pursuing Bachelor of Technology in CSE with a CGPA of 7.8. Active participant in hackathons and technical events.',
    highlights: ['CGPA: 7.8/10', 'Hackathon Winner', 'Full Stack Projects', 'Project Expo 1st Prize'],
    color: '#10B981',
  },
  {
    type: 'achievement',
    icon: FiStar,
    year: '2022',
    title: 'Multiple Technical Achievements',
    company: 'SENGUNTHAR HR SEC SCHOOL',
    location: 'Tamil Nadu',
    description: 'Secured 75% in Higher Secondary Education with distinction in Computer Science. Participated in various technical events.',
    highlights: ['75% Score', 'CS Distinction', 'Hacker Rank (Java)', 'NPTEL Certified'],
    color: '#F59E0B',
  },
];

const TimelineItem = ({ item, index, isLast }) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -60 : 60 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.8, delay: 0.1 }}
      className="timeline-item"
    >
      {/* Left Box (Desktop Only) */}
      <div className="timeline-box timeline-left">
        {index % 2 === 0 && (
          <motion.div
            whileHover={{ scale: 1.02, y: -4 }}
            style={{
              background: 'rgba(15,23,42,0.8)',
              border: `1px solid ${item.color}22`,
              borderRadius: 20,
              padding: '28px 28px',
              backdropFilter: 'blur(20px)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <CardInner item={item} />
          </motion.div>
        )}
      </div>

      {/* Center dot */}
      <div className="timeline-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={inView ? { scale: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          style={{
            width: 52, height: 52,
            borderRadius: '50%',
            background: `linear-gradient(135deg, ${item.color}, ${item.color}80)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: `0 0 30px ${item.color}50`,
            border: '3px solid rgba(5,5,5,1)',
            zIndex: 2,
            flexShrink: 0,
          }}
        >
          <item.icon size={22} color="white" />
        </motion.div>
        {!isLast && (
          <div className="timeline-line" style={{
            background: `linear-gradient(180deg, ${item.color}50, transparent)`,
          }} />
        )}
      </div>

      {/* Right Box (Desktop & Mobile) */}
      <div className="timeline-box timeline-right">
        {index % 2 !== 0 && (
          <motion.div
            whileHover={{ scale: 1.02, y: -4 }}
            style={{
              background: 'rgba(15,23,42,0.8)',
              border: `1px solid ${item.color}22`,
              borderRadius: 20,
              padding: '28px 28px',
              backdropFilter: 'blur(20px)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <CardInner item={item} />
          </motion.div>
        )}
        {/* Mobile Only: Show even index cards here too */}
        {index % 2 === 0 && (
          <div className="timeline-mobile-card">
            <motion.div
              whileHover={{ scale: 1.02, y: -4 }}
              style={{
                background: 'rgba(15,23,42,0.8)',
                border: `1px solid ${item.color}22`,
                borderRadius: 20,
                padding: '28px 28px',
                backdropFilter: 'blur(20px)',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <CardInner item={item} />
            </motion.div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

const CardInner = ({ item }) => (
  <>
    <div style={{
      position: 'absolute', inset: 0,
      background: `radial-gradient(circle at 90% 10%, ${item.color}08, transparent 60%)`,
      pointerEvents: 'none',
    }} />
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
      <span style={{
        fontSize: 12, fontWeight: 700, letterSpacing: 1,
        color: item.color, textTransform: 'uppercase',
        background: `${item.color}15`,
        border: `1px solid ${item.color}30`,
        padding: '4px 12px', borderRadius: 50,
      }}>
        {item.year}
      </span>
    </div>
    <h3 style={{
      fontFamily: 'Space Grotesk, sans-serif',
      fontWeight: 700, fontSize: 18, color: 'white', marginBottom: 4,
    }}>
      {item.title}
    </h3>
    <p style={{ color: item.color, fontSize: 14, fontWeight: 600, marginBottom: 4 }}>
      {item.company}
    </p>
    <p style={{ color: '#475569', fontSize: 13, marginBottom: 14 }}>📍 {item.location}</p>
    <p style={{ color: '#64748B', fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
      {item.description}
    </p>
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      {item.highlights.map((h) => (
        <span key={h} style={{
          padding: '4px 12px',
          background: `${item.color}10`,
          border: `1px solid ${item.color}25`,
          borderRadius: 50,
          fontSize: 11, color: item.color, fontWeight: 600,
        }}>
          ✓ {h}
        </span>
      ))}
    </div>
  </>
);

const Experience = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section id="experience" style={{ padding: '120px 24px', position: 'relative', zIndex: 2 }}>
      <div style={{ maxWidth: 1000, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 72 }}>
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="section-badge"
          >
            💼 Experience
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
            My <span className="gradient-text">Journey</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            style={{ color: '#64748B', fontSize: 17, maxWidth: 560, margin: '0 auto' }}
          >
            From student to professional — a story of growth and relentless learning
          </motion.p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
          {timeline.map((item, i) => (
            <TimelineItem key={i} item={item} index={i} isLast={i === timeline.length - 1} />
          ))}
        </div>
      </div>

      <style>{`
        .timeline-item {
          display: flex;
          gap: 0;
          position: relative;
          flex-direction: row;
          width: 100%;
        }
        .timeline-box {
          flex: 1;
        }
        .timeline-left {
          padding: 0 40px 0 0;
          text-align: right;
        }
        .timeline-right {
          padding: 0 0 0 40px;
          text-align: left;
        }
        .timeline-center {
          display: flex;
          flex-direction: column;
          align-items: center;
          flex-shrink: 0;
          width: 60px;
        }
        .timeline-line {
          flex: 1;
          width: 2px;
          min-height: 60px;
        }
        .timeline-mobile-card {
          display: none;
        }

        @media (max-width: 768px) {
          .timeline-item {
            flex-direction: row !important;
          }
          .timeline-left {
            display: none !important;
          }
          .timeline-right {
            padding: 0 0 0 20px !important;
          }
          .timeline-mobile-card {
            display: block !important;
          }
          .timeline-center {
            width: 40px !important;
          }
          .timeline-center > div:first-child {
            width: 40px !important;
            height: 40px !important;
          }
          .timeline-center svg {
            width: 16px !important;
            height: 16px !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Experience;
