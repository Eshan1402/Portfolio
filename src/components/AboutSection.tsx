'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const stats = [
  { value: '10+', label: 'Projects Built' },
  { value: '3+', label: 'Years Coding' },
  { value: '5+', label: 'Technologies' },
  { value: '∞', label: 'Curiosity' },
];

const traits = [
  {
    icon: '⚡',
    label: 'MERN Stack',
    desc: 'React, Node.js, Express, MongoDB — production-grade full-stack applications built with clean architecture.',
  },
  {
    icon: '🤖',
    label: 'Machine Learning',
    desc: 'Computer Vision, NLP, and predictive models using Python, MediaPipe, and scikit-learn.',
  },
  {
    icon: '🔗',
    label: 'Distributed Systems',
    desc: 'Kafka, microservices, Docker, and event-driven architecture for resilient backend systems.',
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function AboutSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="about"
      className="section-py relative"
    >
      {/* Subtle ambient blob */}
      <div
        className="absolute left-0 top-1/2 -translate-y-1/2 w-[480px] h-[480px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(139,92,246,0.04) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      <div className="section-container" ref={ref}>
        {/* Section header */}
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
          className="mb-20"
        >
          <motion.span variants={fadeUp} className="section-label">01 / ABOUT</motion.span>
          <motion.h2 variants={fadeUp} className="section-title">
            Crafting the Future,
            <br />
            <span
              style={{
                background: 'linear-gradient(135deg, #00f5ff, #8b5cf6)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              One Commit at a Time
            </span>
          </motion.h2>
        </motion.div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          {/* Left: Story */}
          <motion.div
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
            className="space-y-6"
          >
            <motion.p
              variants={fadeUp}
              style={{ color: 'var(--text-secondary)', lineHeight: '1.85', fontSize: '1.05rem' }}
            >
              I&apos;m a final-year Computer Science Engineer with a deep passion for building systems
              that <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>scale, perform, and adapt</span>.
              My journey spans from crafting polished React UIs to architecting distributed backend systems.
            </motion.p>

            <motion.p
              variants={fadeUp}
              style={{ color: 'var(--text-secondary)', lineHeight: '1.85', fontSize: '1.05rem' }}
            >
              I thrive at the intersection of{' '}
              <span style={{ color: 'var(--accent-cyan)', fontWeight: 600 }}>software engineering</span> and{' '}
              <span style={{ color: '#8b5cf6', fontWeight: 600 }}>machine learning</span> — building intelligent
              applications that solve real-world problems with elegance and precision.
            </motion.p>

            <motion.p
              variants={fadeUp}
              style={{ color: 'var(--text-secondary)', lineHeight: '1.85', fontSize: '1.05rem' }}
            >
              When I&apos;m not shipping code, I lead technical communities, mentor peers, and dive deep into
              distributed systems research. Currently seeking roles where I can make systems faster, smarter, and
              more reliable.
            </motion.p>

            {/* Stats */}
            <motion.div variants={fadeUp} className="grid grid-cols-4 gap-8 pt-8">
              {stats.map(({ value, label }) => (
                <div key={label} className="text-center">
                  <div
                    className="text-3xl font-bold mb-1.5"
                    style={{
                      fontFamily: 'Space Grotesk, sans-serif',
                      background: 'linear-gradient(135deg, #00f5ff, #8b5cf6)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}
                  >
                    {value}
                  </div>
                  <div
                    className="text-xs leading-snug"
                    style={{ color: 'var(--text-muted)', fontFamily: 'JetBrains Mono, monospace' }}
                  >
                    {label}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: Trait cards */}
          <motion.div
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
            className="space-y-4"
          >
            {traits.map(({ icon, label, desc }, i) => (
              <motion.div
                key={label}
                variants={fadeUp}
                custom={i}
                className="group p-7 rounded-2xl relative overflow-hidden"
                style={{
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid rgba(255,255,255,0.05)',
                }}
                whileHover={{
                  background: 'rgba(0,245,255,0.03)',
                  borderColor: 'rgba(0,245,255,0.15)',
                }}
                transition={{ duration: 0.25 }}
              >
                <div className="flex items-start gap-5">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                    style={{
                      background: 'rgba(0,245,255,0.06)',
                      border: '1px solid rgba(0,245,255,0.1)',
                    }}
                  >
                    {icon}
                  </div>
                  <div>
                    <h3
                      className="font-semibold text-base mb-2"
                      style={{ fontFamily: 'Space Grotesk, sans-serif', color: 'var(--text-primary)' }}
                    >
                      {label}
                    </h3>
                    <p
                      className="text-sm"
                      style={{ color: 'var(--text-secondary)', lineHeight: '1.75' }}
                    >
                      {desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
