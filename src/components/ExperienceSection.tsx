'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const timeline = [
  {
    year: '2024 – Present',
    role: 'Junior Web Developer',
    org: 'Freelance / Client Projects',
    type: 'WORK',
    desc: 'Delivered end-to-end MERN stack applications for clients — e-commerce platforms, dashboards, and REST APIs. Focused on performance optimization and clean architecture.',
    tags: ['React', 'Node.js', 'MongoDB', 'REST API'],
    color: '#00f5ff',
  },
  {
    year: '2023 – 2024',
    role: 'President, Abacus Society',
    org: 'University Technical Club',
    type: 'LEADERSHIP',
    desc: 'Led the 80+ member technical society, organized 12+ workshops, hackathons, and coding competitions. Mentored juniors in DSA, web development, and ML fundamentals.',
    tags: ['Leadership', 'Mentorship', 'Event Management'],
    color: '#8b5cf6',
  },
  {
    year: '2022 – 2023',
    role: 'CS Engineering Student',
    org: 'Final Year — Core Specialization',
    type: 'EDUCATION',
    desc: 'Deep-dived into distributed systems, microservices, and machine learning. Built capstone projects spanning Kafka-based transaction systems and computer vision controllers.',
    tags: ['DSA', 'OS', 'ML', 'Distributed Systems'],
    color: '#10b981',
  },
];

export default function ExperienceSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="experience"
      className="section-py relative"
    >
      <div
        className="absolute right-0 top-1/3 w-[400px] h-[400px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(0,245,255,0.03) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      <div className="section-container" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <span className="section-label">02 / EXPERIENCE</span>
          <h2 className="section-title">
            My Journey &{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #00f5ff, #8b5cf6)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Impact
            </span>
          </h2>
        </motion.div>

        {/* Cards */}
        <div className="max-w-3xl space-y-16">
          {timeline.map(({ year, role, org, desc, tags, color, type }, i) => (
            <motion.div
              key={role}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.12, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <div
                className="grid grid-cols-1 md:grid-cols-[160px_1fr] rounded-2xl overflow-hidden"
                style={{
                  border: '1px solid rgba(255,255,255,0.05)',
                  background: 'rgba(255,255,255,0.018)',
                }}
              >
                {/* Date column */}
                <div
                  className="flex flex-col justify-center px-6 py-7"
                  style={{
                    borderRight: '1px solid rgba(255,255,255,0.05)',
                    background: `${color}06`,
                  }}
                >
                  <span
                    className="inline-block text-[10px] tracking-[0.18em] font-medium mb-3 px-2.5 py-1 rounded-full w-fit"
                    style={{
                      color,
                      background: `${color}12`,
                      border: `1px solid ${color}25`,
                      fontFamily: 'JetBrains Mono, monospace',
                    }}
                  >
                    {type}
                  </span>
                  <div className="flex items-center gap-2 mb-2">
                    <div
                      className="w-2 h-2 rounded-full flex-shrink-0"
                      style={{ background: color }}
                    />
                    <div className="flex-1 h-px" style={{ background: `${color}25` }} />
                  </div>
                  <p
                    className="text-xs leading-snug"
                    style={{ color, fontFamily: 'JetBrains Mono, monospace' }}
                  >
                    {year}
                  </p>
                </div>

                {/* Content column */}
                <motion.div
                  className="px-8 py-8"
                  style={{ backgroundColor: 'rgba(0,0,0,0)' }}
                  whileHover={{ backgroundColor: `${color}06` }}
                  transition={{ duration: 0.25 }}
                >
                  <h3
                    className="text-lg font-bold mb-1"
                    style={{ fontFamily: 'Space Grotesk, sans-serif', color: 'var(--text-primary)', letterSpacing: '-0.01em' }}
                  >
                    {role}
                  </h3>
                  <p
                    className="text-sm mb-5"
                    style={{ color: 'var(--text-muted)', fontFamily: 'Inter, sans-serif' }}
                  >
                    {org}
                  </p>
                  <p
                    className="text-sm mb-6"
                    style={{ color: 'var(--text-secondary)', lineHeight: '1.8' }}
                  >
                    {desc}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {tags.map(tag => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full text-xs"
                        style={{
                          background: `${color}08`,
                          border: `1px solid ${color}20`,
                          color,
                          fontFamily: 'JetBrains Mono, monospace',
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
