'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const projects = [
  {
    id: 'distributed-transaction',
    title: 'Distributed Transaction Microservice',
    subtitle: 'Event-Driven Architecture at Scale',
    desc: 'A production-grade distributed transaction system using the Saga pattern with Kafka event streaming. Handles complex multi-service workflows with compensation logic, idempotency, and exactly-once delivery.',
    tags: ['Spring Boot', 'Apache Kafka', 'Docker', 'Microservices', 'PostgreSQL'],
    color: '#00f5ff',
    icon: '🔗',
    github: 'https://github.com/eshansaxena',
    highlights: ['Saga Pattern', 'Exactly-once delivery', 'Auto-recovery', 'Distributed tracing'],
  },
  {
    id: 'ecommerce-mern',
    title: 'E-Commerce Platform',
    subtitle: 'Full-Stack MERN Application',
    desc: 'A feature-complete e-commerce platform with real-time inventory management, Stripe payment integration, JWT auth, and an optimized React frontend with lazy loading.',
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'Stripe', 'Redux'],
    color: '#8b5cf6',
    icon: '🛒',
    github: 'https://github.com/eshansaxena',
    highlights: ['Stripe payments', 'Real-time inventory', 'Admin dashboard', 'JWT auth'],
  },
  {
    id: 'gesture-controller',
    title: 'Hand Gesture Controller',
    subtitle: 'Computer Vision System',
    desc: 'A real-time hand gesture recognition system using MediaPipe and OpenCV with a custom Kalman filter for jitter reduction. Controls mouse, media, and apps through 12 gestures at 30+ FPS.',
    tags: ['Python', 'MediaPipe', 'OpenCV', 'Kalman Filter', 'PyAutoGUI'],
    color: '#10b981',
    icon: '✋',
    github: 'https://github.com/eshansaxena',
    highlights: ['30+ FPS tracking', 'Kalman smoothing', '12 gesture types', 'Cross-platform'],
  },
];

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 48 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="group rounded-2xl overflow-hidden flex flex-col h-full backdrop-blur-xl"
      style={{
        background: `linear-gradient(135deg, rgba(255,255,255,0.02), ${project.color}05)`,
        border: `1px solid ${project.color}18`,
      }}
      whileHover={{
        boxShadow: `0 12px 40px ${project.color}20`,
        borderColor: `${project.color}40`,
        scale: 1.02,
      }}
    >
      {/* Top accent bar */}
      <div
        className="h-0.5 w-full"
        style={{ background: `linear-gradient(90deg, ${project.color}60, transparent)` }}
      />

      <div className="p-8 flex flex-col flex-1">
        {/* Header row */}
        <div className="flex items-start justify-between mb-7">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
            style={{
              background: `${project.color}10`,
              border: `1px solid ${project.color}20`,
            }}
          >
            {project.icon}
          </div>
          <motion.a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="w-9 h-9 rounded-full flex items-center justify-center"
            style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.07)',
            }}
            whileHover={{
              background: `${project.color}12`,
              borderColor: `${project.color}30`,
            }}
            onClick={e => e.stopPropagation()}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" style={{ color: 'var(--text-secondary)' }}>
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
          </motion.a>
        </div>

        {/* Meta + title */}
        <div
          className="text-xs tracking-[0.12em] mb-2"
          style={{ color: project.color, fontFamily: 'var(--font-mono)' }}
        >
          {project.subtitle}
        </div>
        <h3
          className="text-lg font-bold mb-4"
          style={{
            fontFamily: 'var(--font-display)',
            color: 'var(--text-primary)',
            letterSpacing: '-0.01em',
            lineHeight: 1.3,
          }}
        >
          {project.title}
        </h3>

        <p
          className="text-sm mb-6 flex-1"
          style={{ color: 'var(--text-secondary)', lineHeight: '1.8' }}
        >
          {project.desc}
        </p>

        {/* Highlights */}
        <div className="grid grid-cols-2 gap-y-2 gap-x-3 mb-7">
          {project.highlights.map(h => (
            <div key={h} className="flex items-center gap-2 text-xs" style={{ color: 'var(--text-secondary)' }}>
              <div className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: project.color }} />
              {h}
            </div>
          ))}
        </div>

        {/* Tech badges */}
        <div className="flex flex-wrap gap-2">
          {project.tags.map(tag => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-full text-xs"
              style={{
                background: `${project.color}07`,
                border: `1px solid ${project.color}18`,
                color: project.color,
                fontFamily: 'var(--font-mono)',
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function ProjectsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="projects"
      className="section-py relative"
    >
      {/* Faint grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.012) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.012) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
      />

      <div className="section-container relative z-10" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <span className="section-label">03 / PROJECTS</span>
          <h2 className="section-title">
            Featured{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #00f5ff, #8b5cf6)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Projects
            </span>
          </h2>
          <p className="section-subtitle">
            Production-grade systems built with engineering excellence and attention to detail.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
