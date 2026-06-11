import React, { useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import LoadingScreen from './components/LoadingScreen';
import AvatarGreeting from './components/AvatarGreeting';
import CustomCursor from './components/CustomCursor';
import ParticleBackground from './components/ParticleBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Certificates from './components/Certificates';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';

const Divider = ({ color = '#8B5CF6' }) => (
  <div style={{
    maxWidth: 1280, margin: '0 auto', padding: '0 24px',
    display: 'flex', alignItems: 'center', gap: 16,
  }}>
    <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.04)' }} />
    <div style={{
      width: 6, height: 6, borderRadius: '50%',
      background: color, boxShadow: `0 0 12px ${color}`,
    }} />
    <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.04)' }} />
  </div>
);

function App() {
  const [loading, setLoading] = useState(true);
  const [greeting, setGreeting] = useState(true); // show avatar after load
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <>
      {/* 1. Loading screen */}
      {loading && <LoadingScreen onComplete={() => setLoading(false)} />}

      {/* 2. AI Avatar greeting (after load, before main content) */}
      {!loading && greeting && (
        <AvatarGreeting onComplete={() => setGreeting(false)} />
      )}

      {/* 3. Main portfolio */}
      {!loading && (
        <>
          {/* Scroll progress bar */}
          <motion.div
            style={{
              position: 'fixed', top: 0, left: 0, right: 0,
              height: 3, scaleX, originX: 0,
              background: 'linear-gradient(90deg, #8B5CF6, #06B6D4, #F59E0B)',
              zIndex: 10000,
            }}
          />

          <CustomCursor />
          <div className="noise-overlay" />
          <ParticleBackground />
          <Navbar />

          <main style={{ position: 'relative', zIndex: 1 }}>
            <Hero />
            <Divider color="#8B5CF6" />
            <About />
            <Divider color="#06B6D4" />
            <Skills />
            <Divider color="#F59E0B" />
            <Projects />
            <Divider color="#EC4899" />
            <Experience />
            <Divider color="#10B981" />
            <Certificates />
            <Divider color="#F59E0B" />
            <Services />
            <Divider color="#3B82F6" />
            <Contact />
          </main>

          <Footer />
        </>
      )}
    </>
  );
}

export default App;
