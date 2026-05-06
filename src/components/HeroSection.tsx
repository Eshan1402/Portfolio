'use client';

import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import Image from 'next/image';

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Radial gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 60% 50%, rgba(0,245,255,0.04) 0%, transparent 70%), radial-gradient(ellipse 60% 80% at 20% 60%, rgba(139,92,246,0.06) 0%, transparent 70%)',
          zIndex: 2,
        }}
      />

      <div className="section-container relative z-10 w-full" style={{ paddingTop: '120px', paddingBottom: '100px' }}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          {/* Left: Text content */}
          <div className="order-2 lg:order-1">
            {/* Status badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8"
              style={{
                background: 'rgba(16,185,129,0.08)',
                border: '1px solid rgba(16,185,129,0.25)',
              }}
            >
              <span
                className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse-glow"
                style={{ boxShadow: '0 0 6px #10b981' }}
              />
              <span className="text-xs tracking-[0.15em] text-[#10b981]" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                OPEN TO OPPORTUNITIES
              </span>
            </motion.div>

            {/* Main heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-5xl sm:text-6xl xl:text-7xl font-bold leading-[1.1] mb-6"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              <span style={{ color: 'var(--text-primary)' }}>Hi, I&apos;m </span>
              <span
                style={{
                  background: 'linear-gradient(135deg, #00f5ff, #8b5cf6)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Eshan
              </span>
              <br />
              <span style={{ color: 'var(--text-primary)' }}>Saxena</span>
            </motion.h1>

            {/* Typing animation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.6 }}
              className="flex items-center gap-3 mb-8"
            >
              <span style={{ color: 'var(--text-secondary)', fontFamily: 'JetBrains Mono, monospace' }} className="text-sm">
                {'>'}
              </span>
              <TypeAnimation
                sequence={[
                  'Full-Stack MERN Developer',
                  2000,
                  'Machine Learning Engineer',
                  2000,
                  'Distributed Systems Architect',
                  2000,
                  'Open Source Contributor',
                  2000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  color: 'var(--accent-cyan)',
                  fontSize: '1rem',
                }}
              />
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.6 }}
              className="text-lg mb-12 max-w-lg"
              style={{ color: 'var(--text-secondary)', lineHeight: '1.8' }}
            >
              Building <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>scalable systems</span> and{' '}
              <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>intelligent experiences</span> at the intersection of
              full-stack engineering and machine learning.
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.35, duration: 0.6 }}
              className="flex flex-wrap gap-4"
            >
              <motion.a
                href="#projects"
                onClick={(e) => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }); }}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm transition-all duration-300"
                style={{
                  background: 'linear-gradient(135deg, #00f5ff, #0080ff)',
                  color: '#050508',
                  boxShadow: '0 0 30px rgba(0,245,255,0.25)',
                  fontFamily: 'Space Grotesk, sans-serif',
                }}
                whileHover={{ scale: 1.05, boxShadow: '0 0 50px rgba(0,245,255,0.5)' }}
                whileTap={{ scale: 0.95 }}
              >
                View My Work
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </motion.a>

              <motion.a
                href="#contact"
                onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm transition-all duration-300"
                style={{
                  background: 'transparent',
                  border: '1px solid rgba(255,255,255,0.15)',
                  color: 'var(--text-primary)',
                  fontFamily: 'Space Grotesk, sans-serif',
                }}
                whileHover={{ scale: 1.05, borderColor: 'rgba(139,92,246,0.5)', boxShadow: '0 0 20px rgba(139,92,246,0.2)' }}
                whileTap={{ scale: 0.95 }}
              >
                Get in Touch
              </motion.a>
            </motion.div>

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5, duration: 0.6 }}
              className="flex items-center gap-6 mt-10"
            >
              <span className="text-xs tracking-[0.15em]" style={{ color: 'var(--text-muted)', fontFamily: 'JetBrains Mono, monospace' }}>
                FIND ME ON
              </span>
              <div className="flex gap-4">
                {[
                  { label: 'GitHub', href: 'https://github.com/eshansaxena', icon: 'M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z' },
                  { label: 'LinkedIn', href: 'https://linkedin.com/in/eshansaxena', icon: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z' },
                ].map(({ label, href, icon }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 flex items-center justify-center rounded-full transition-all duration-300"
                    style={{
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.08)',
                    }}
                    whileHover={{
                      scale: 1.15,
                      background: 'rgba(0,245,255,0.1)',
                      borderColor: 'rgba(0,245,255,0.3)',
                    }}
                    title={label}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" style={{ color: 'var(--text-secondary)' }}>
                      <path d={icon} />
                    </svg>
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right: Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.9, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 lg:order-2 flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Rotating outer ring */}
              <motion.div
                className="absolute -inset-6 rounded-full"
                style={{
                  border: '1px dashed rgba(0,245,255,0.2)',
                }}
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              />
              {/* Rotating middle ring */}
              <motion.div
                className="absolute -inset-3 rounded-full"
                style={{
                  border: '1px solid rgba(139,92,246,0.15)',
                  background: 'conic-gradient(from 0deg, transparent 70%, rgba(139,92,246,0.3) 100%)',
                }}
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
              />

              {/* Photo container */}
              <motion.div
                className="relative w-72 h-72 sm:w-80 sm:h-80 rounded-full overflow-hidden"
                style={{
                  border: '2px solid rgba(0,245,255,0.3)',
                  boxShadow: '0 0 40px rgba(0,245,255,0.15), 0 0 100px rgba(0,245,255,0.05), inset 0 0 30px rgba(0,245,255,0.05)',
                }}
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                whileHover={{ scale: 1.03, boxShadow: '0 0 60px rgba(0,245,255,0.3), 0 0 120px rgba(0,245,255,0.1)' }}
              >
                <Image
                  src="/eshan.png"
                  alt="Eshan Saxena - Full Stack Engineer"
                  fill
                  sizes="(max-width: 640px) 288px, 320px"
                  className="object-cover object-top"
                  priority
                />
                {/* Gradient overlay at bottom */}
                <div
                  className="absolute inset-x-0 bottom-0 h-1/3"
                  style={{ background: 'linear-gradient(transparent, rgba(5,5,8,0.4))' }}
                />
              </motion.div>

              {/* Floating badges */}
              <motion.div
                className="absolute -right-4 top-8 px-3 py-2 rounded-xl text-xs font-medium"
                style={{
                  background: 'rgba(5,5,8,0.9)',
                  border: '1px solid rgba(0,245,255,0.3)',
                  color: 'var(--accent-cyan)',
                  backdropFilter: 'blur(10px)',
                  fontFamily: 'JetBrains Mono, monospace',
                  boxShadow: '0 0 20px rgba(0,245,255,0.15)',
                }}
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              >
                ⚡ MERN Stack
              </motion.div>

              <motion.div
                className="absolute -left-4 bottom-12 px-3 py-2 rounded-xl text-xs font-medium"
                style={{
                  background: 'rgba(5,5,8,0.9)',
                  border: '1px solid rgba(139,92,246,0.3)',
                  color: '#8b5cf6',
                  backdropFilter: 'blur(10px)',
                  fontFamily: 'JetBrains Mono, monospace',
                  boxShadow: '0 0 20px rgba(139,92,246,0.15)',
                }}
                animate={{ y: [0, 4, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              >
                🤖 ML Engineer
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <span className="text-xs tracking-[0.2em]" style={{ color: 'var(--text-muted)', fontFamily: 'JetBrains Mono, monospace' }}>
          SCROLL
        </span>
        <motion.div
          className="w-px h-12"
          style={{ background: 'linear-gradient(to bottom, rgba(0,245,255,0.5), transparent)' }}
          animate={{ scaleY: [0, 1, 0], originY: 0 }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
      </motion.div>
    </section>
  );
}
