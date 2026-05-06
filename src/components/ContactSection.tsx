'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

export default function ContactSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [focused, setFocused] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    // Simulate sending
    await new Promise(r => setTimeout(r, 1500));
    setSending(false);
    setSent(true);
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setSent(false), 4000);
  };

  const inputStyle = (field: string) => ({
    background: 'rgba(255,255,255,0.03)',
    border: `1px solid ${focused === field ? 'rgba(0,245,255,0.4)' : 'rgba(255,255,255,0.06)'}`,
    color: 'var(--text-primary)',
    outline: 'none',
    transition: 'all 0.3s ease',
    boxShadow: focused === field ? '0 0 20px rgba(0,245,255,0.08)' : 'none',
    fontFamily: 'Inter, sans-serif',
    borderRadius: '12px',
    padding: '14px 18px',
    width: '100%',
    fontSize: '0.95rem',
    resize: 'none' as const,
  });

  const socialLinks = [
    {
      label: 'GitHub',
      href: 'https://github.com/Eshan1402',
      color: '#00f5ff',
      icon: 'M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/eshanbsaxena/',
      color: '#8b5cf6',
      icon: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
    },
    {
      label: 'Email',
      href: 'mailto:eshanbsaxena@gmail.com',
      color: '#10b981',
      icon: 'M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z',
    },
  ];

  return (
    <section
      id="contact"
      className="section-py relative"
    >
      {/* Background effects */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 70% 60% at 50% 100%, rgba(139,92,246,0.06) 0%, transparent 70%)',
        }}
      />

      <div className="section-container relative z-10" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span
            className="inline-block text-xs tracking-[0.3em] mb-4"
            style={{ color: 'var(--accent-cyan)', fontFamily: 'JetBrains Mono, monospace' }}
          >
            05 / CONTACT
          </span>
          <h2
            className="text-4xl sm:text-5xl font-bold mb-4"
            style={{ fontFamily: 'Space Grotesk, sans-serif', color: 'var(--text-primary)' }}
          >
            Let&apos;s Build{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #00f5ff, #8b5cf6)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Something Great
            </span>
          </h2>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
            Open to full-time roles, freelance projects, and exciting collaborations. Let&apos;s connect!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 max-w-5xl mx-auto">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-8"
          >
            <div>
              <h3
                className="text-2xl font-bold mb-4"
                style={{ fontFamily: 'Space Grotesk, sans-serif', color: 'var(--text-primary)' }}
              >
                Ready to collaborate?
              </h3>
              <p className="leading-[1.85]" style={{ color: 'var(--text-secondary)' }}>
                I&apos;m actively looking for opportunities where I can contribute my skills in full-stack development,
                machine learning, and distributed systems. Whether it&apos;s a startup or a global tech company, I&apos;m
                ready to ship excellence.
              </p>
            </div>

            {/* Social links */}
            <div className="space-y-4">
              {socialLinks.map(({ label, href, color, icon }) => (
                <motion.a
                  key={label}
                  href={href}
                  target={label !== 'Email' ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl group transition-all duration-300"
                  style={{
                    background: 'rgba(255,255,255,0.02)',
                    border: '1px solid rgba(255,255,255,0.06)',
                  }}
                  whileHover={{
                    borderColor: `${color}40`,
                    background: `${color}06`,
                    x: 4,
                  }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: `${color}12`, border: `1px solid ${color}25` }}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill={color}>
                      <path d={icon} />
                    </svg>
                  </div>
                  <div>
                    <div className="font-medium text-sm" style={{ color: 'var(--text-primary)', fontFamily: 'Space Grotesk, sans-serif' }}>
                      {label}
                    </div>
                    <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      {label === 'GitHub' ? '@eshansaxena' :
                       label === 'LinkedIn' ? 'linkedin.com/in/eshansaxena' :
                       'eshan@example.com'}
                    </div>
                  </div>
                  <svg
                    className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity"
                    width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-xs tracking-[0.1em] mb-2" style={{ color: 'var(--text-muted)', fontFamily: 'JetBrains Mono, monospace' }}>
                  YOUR NAME
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={formData.name}
                  onChange={e => setFormData(p => ({ ...p, name: e.target.value }))}
                  onFocus={() => setFocused('name')}
                  onBlur={() => setFocused('')}
                  required
                  placeholder="John Doe"
                  style={inputStyle('name')}
                />
              </div>

              <div>
                <label className="block text-xs tracking-[0.1em] mb-2" style={{ color: 'var(--text-muted)', fontFamily: 'JetBrains Mono, monospace' }}>
                  EMAIL ADDRESS
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={formData.email}
                  onChange={e => setFormData(p => ({ ...p, email: e.target.value }))}
                  onFocus={() => setFocused('email')}
                  onBlur={() => setFocused('')}
                  required
                  placeholder="john@company.com"
                  style={inputStyle('email')}
                />
              </div>

              <div>
                <label className="block text-xs tracking-[0.1em] mb-2" style={{ color: 'var(--text-muted)', fontFamily: 'JetBrains Mono, monospace' }}>
                  MESSAGE
                </label>
                <textarea
                  id="contact-message"
                  value={formData.message}
                  onChange={e => setFormData(p => ({ ...p, message: e.target.value }))}
                  onFocus={() => setFocused('message')}
                  onBlur={() => setFocused('')}
                  required
                  rows={5}
                  placeholder="Tell me about your project or opportunity..."
                  style={inputStyle('message')}
                />
              </div>

              <motion.button
                id="contact-submit"
                type="submit"
                disabled={sending || sent}
                className="w-full py-4 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all"
                style={{
                  background: sent
                    ? 'rgba(16,185,129,0.15)'
                    : 'linear-gradient(135deg, #00f5ff, #0080ff)',
                  color: sent ? '#10b981' : '#050508',
                  border: sent ? '1px solid rgba(16,185,129,0.4)' : 'none',
                  boxShadow: sent ? 'none' : '0 0 30px rgba(0,245,255,0.25)',
                  fontFamily: 'Space Grotesk, sans-serif',
                  cursor: sending ? 'not-allowed' : 'pointer',
                  opacity: sending ? 0.7 : 1,
                }}
                whileHover={!sending && !sent ? { scale: 1.02, boxShadow: '0 0 50px rgba(0,245,255,0.4)' } : {}}
                whileTap={!sending && !sent ? { scale: 0.98 } : {}}
              >
                {sending ? (
                  <>
                    <motion.div
                      className="w-4 h-4 rounded-full border-2 border-t-transparent"
                      style={{ borderColor: 'rgba(5,5,8,0.5)', borderTopColor: 'transparent' }}
                      animate={{ rotate: 360 }}
                      transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                    />
                    Sending...
                  </>
                ) : sent ? (
                  <>✓ Message Sent!</>
                ) : (
                  <>
                    Send Message
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                    </svg>
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
