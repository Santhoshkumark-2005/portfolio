import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  FiMail, FiPhone, FiMapPin, FiSend,
  FiGithub, FiLinkedin, FiInstagram, FiTwitter,
} from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import toast, { Toaster } from 'react-hot-toast';

const Contact = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error('Please fill in all required fields', {
        style: { background: '#1E293B', color: '#E2E8F0', border: '1px solid rgba(239,68,68,0.3)' },
      });
      return;
    }
    setLoading(true);
    try {
      const response = await fetch('https://formsubmit.co/ajax/santhoshkumar97427@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          subject: form.subject || 'Portfolio Contact Message',
          message: form.message
        })
      });
      
      const data = await response.json();
      
      if (response.ok && (data.success === 'true' || data.success === true)) {
        toast.success('Message sent successfully! I\'ll respond within 24 hours.', {
          style: { background: '#1E293B', color: '#E2E8F0', border: '1px solid rgba(139,92,246,0.3)' },
          duration: 5000,
        });
        setForm({ name: '', email: '', subject: '', message: '' });
      } else {
        throw new Error(data.message || 'Failed to send message');
      }
    } catch (error) {
      const errMsg = error?.message || '';
      if (errMsg.includes('Activation') || errMsg.includes('activation') || errMsg.includes('Activate') || errMsg.includes('activate')) {
        toast.error('Activation Required! Check your email (santhoshkumar97427@gmail.com) and click the "Activate Form" link to enable contact requests.', {
          style: { background: '#1E293B', color: '#F59E0B', border: '1px solid rgba(245,158,11,0.5)' },
          duration: 12000,
        });
      } else {
        toast.error('Failed to send message. Please try again later or email me directly.', {
          style: { background: '#1E293B', color: '#E2E8F0', border: '1px solid rgba(239,68,68,0.3)' },
        });
      }
      console.error('Email send error:', error);
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = (name) => ({
    width: '100%',
    background: 'rgba(15,23,42,0.8)',
    border: `1px solid ${focused === name ? '#8B5CF6' : 'rgba(255,255,255,0.08)'}`,
    borderRadius: 14,
    padding: '14px 18px',
    color: '#E2E8F0',
    fontSize: 15,
    outline: 'none',
    transition: 'all 0.3s ease',
    fontFamily: 'Inter, sans-serif',
    boxShadow: focused === name ? '0 0 0 3px rgba(139,92,246,0.15), 0 0 20px rgba(139,92,246,0.08)' : 'none',
  });

  const socials = [
    { icon: FiGithub, href: 'https://github.com/Santhoshkumark-2005', label: 'GitHub', color: '#E2E8F0' },
    { icon: FiLinkedin, href: 'https://www.linkedin.com/in/santhosh-kumar-6a498a2a0', label: 'LinkedIn', color: '#0EA5E9' },
    { icon: FaWhatsapp, href: 'https://wa.me/918122641033', label: 'WhatsApp', color: '#22C55E' },
     { icon: FiMail, href: 'mailto:santhoshkumar97427@gmail.com', label: 'Email', color: '#F59E0B' },
    { icon: FiInstagram, href: 'https://www.instagram.com/sandy__official_57', label: 'Instagram', color: '#EC4899' },
  ];

  return (
    <section id="contact" style={{ padding: '120px 24px 80px', position: 'relative', zIndex: 2 }}>
      <Toaster position="top-right" />

      <div style={{
        position: 'absolute', top: '20%', right: '-5%',
        width: 400, height: 400,
        background: 'radial-gradient(circle, rgba(139,92,246,0.06), transparent)',
        borderRadius: '50%', pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 72 }}>
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="section-badge"
          >
            📬 Contact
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
            Let's <span className="gradient-text">Connect</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            style={{ color: '#64748B', fontSize: 17, maxWidth: 560, margin: '0 auto' }}
          >
            Have a project in mind? Let's build something amazing together.
          </motion.p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: 40,
        }}>
          {/* Left info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            style={{ display: 'flex', flexDirection: 'column', gap: 24 }}
          >
            <div style={{
              background: 'rgba(15,23,42,0.7)',
              border: '1px solid rgba(139,92,246,0.15)',
              borderRadius: 24,
              padding: '32px 28px',
              backdropFilter: 'blur(20px)',
            }}>
              <h3 style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontWeight: 700, fontSize: 22, color: 'white', marginBottom: 8,
              }}>
                Ready to Start?
              </h3>
              <p style={{ color: '#64748B', fontSize: 14, lineHeight: 1.7, marginBottom: 28 }}>
                I'm available for freelance projects, full-time roles, and exciting collaborations. Let's talk!
              </p>

              {[
                { icon: FiMail, label: 'Email', value: 'santhoshkumar97427@gmail.com', color: '#8B5CF6' },
                { icon: FiPhone, label: 'Phone / WhatsApp', value: '+91 8122641033', color: '#06B6D4' },
                { icon: FiMapPin, label: 'Location', value: 'Coimbatore, Tamil Nadu', color: '#F59E0B' },
              ].map(({ icon: Icon, label, value, color }) => (
                <div key={label} style={{
                  display: 'flex', alignItems: 'center', gap: 14,
                  padding: '14px 16px',
                  background: `${color}08`,
                  border: `1px solid ${color}20`,
                  borderRadius: 14,
                  marginBottom: 12,
                }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: 12,
                    background: `${color}15`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0,
                  }}>
                    <Icon size={18} color={color} />
                  </div>
                  <div>
                    <div style={{ fontSize: 11, color: '#475569', fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase' }}>
                      {label}
                    </div>
                    <div style={{ fontSize: 14, color: '#CBD5E1', fontWeight: 500, marginTop: 2 }}>
                      {value}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick WhatsApp */}
            <motion.a
              href="https://wa.me/918122641033?text=Hi%20Santhosh!%20I'd%20like%20to%20discuss%20a%20project%20with%20you."
              target="_blank"
              whileHover={{ scale: 1.03, boxShadow: '0 20px 50px rgba(34,197,94,0.3)' }}
              whileTap={{ scale: 0.97 }}
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14,
                padding: '18px 32px',
                background: 'linear-gradient(135deg, #22C55E, #16A34A)',
                borderRadius: 18,
                color: 'white',
                fontSize: 15, fontWeight: 700,
                textDecoration: 'none',
                boxShadow: '0 10px 30px rgba(34,197,94,0.25)',
              }}
            >
              <FaWhatsapp size={22} />
              Chat on WhatsApp
            </motion.a>

            {/* Social links */}
            <div style={{ display: 'flex', gap: 12 }}>
              {socials.map(({ icon: Icon, href, label, color }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.15, y: -4, boxShadow: `0 12px 30px ${color}30` }}
                  whileTap={{ scale: 0.9 }}
                  title={label}
                  style={{
                    flex: 1, height: 48,
                    borderRadius: 14,
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color,
                    backdropFilter: 'blur(10px)',
                    transition: 'all 0.3s ease',
                  }}
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right – Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <div style={{
              background: 'rgba(15,23,42,0.7)',
              border: '1px solid rgba(139,92,246,0.15)',
              borderRadius: 24,
              padding: '36px 32px',
              backdropFilter: 'blur(20px)',
              position: 'relative',
              overflow: 'hidden',
            }}>
              <div style={{
                position: 'absolute', inset: 0,
                background: 'radial-gradient(circle at 100% 0%, rgba(139,92,246,0.06), transparent 50%)',
                pointerEvents: 'none',
              }} />

              <h3 style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontWeight: 700, fontSize: 20, color: 'white', marginBottom: 24,
              }}>
                Send a Message
              </h3>

              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                  <div>
                    <label style={{ fontSize: 12, color: '#64748B', fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', display: 'block', marginBottom: 6 }}>
                      Name *
                    </label>
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      onFocus={() => setFocused('name')}
                      onBlur={() => setFocused(null)}
                      placeholder="Your name"
                      style={inputStyle('name')}
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: 12, color: '#64748B', fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', display: 'block', marginBottom: 6 }}>
                      Email *
                    </label>
                    <input
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      onFocus={() => setFocused('email')}
                      onBlur={() => setFocused(null)}
                      placeholder="your@email.com"
                      style={inputStyle('email')}
                    />
                  </div>
                </div>

                <div>
                  <label style={{ fontSize: 12, color: '#64748B', fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', display: 'block', marginBottom: 6 }}>
                    Subject
                  </label>
                  <input
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    onFocus={() => setFocused('subject')}
                    onBlur={() => setFocused(null)}
                    placeholder="Project inquiry, collaboration..."
                    style={inputStyle('subject')}
                  />
                </div>

                <div>
                  <label style={{ fontSize: 12, color: '#64748B', fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', display: 'block', marginBottom: 6 }}>
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    onFocus={() => setFocused('message')}
                    onBlur={() => setFocused(null)}
                    placeholder="Tell me about your project..."
                    rows={5}
                    style={{ ...inputStyle('message'), resize: 'vertical', minHeight: 130 }}
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={{ scale: 1.02, boxShadow: '0 20px 50px rgba(139,92,246,0.4)' }}
                  whileTap={{ scale: 0.98 }}
                  style={{
                    background: loading
                      ? 'rgba(139,92,246,0.4)'
                      : 'linear-gradient(135deg, #8B5CF6, #06B6D4)',
                    border: 'none',
                    borderRadius: 14,
                    padding: '16px 28px',
                    color: 'white',
                    fontSize: 15, fontWeight: 700,
                    cursor: loading ? 'not-allowed' : 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
                    transition: 'all 0.3s ease',
                  }}
                >
                  {loading ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        style={{ width: 18, height: 18, border: '2px solid white', borderTopColor: 'transparent', borderRadius: '50%' }}
                      />
                      Sending...
                    </>
                  ) : (
                    <>
                      <FiSend size={18} />
                      Send Message
                    </>
                  )}
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
