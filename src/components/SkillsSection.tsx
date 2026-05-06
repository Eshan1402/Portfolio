'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const skillCategories = [
  {
    label: 'Frontend',
    color: '#00f5ff',
    skills: [
      { name: 'React.js', level: 92, icon: '⚛️' },
      { name: 'Next.js', level: 85, icon: '▲' },
      { name: 'TypeScript', level: 80, icon: '🔷' },
      { name: 'Tailwind CSS', level: 90, icon: '🎨' },
    ],
  },
  {
    label: 'Backend',
    color: '#8b5cf6',
    skills: [
      { name: 'Node.js', level: 88, icon: '🟢' },
      { name: 'Express.js', level: 85, icon: '⚡' },
      { name: 'Spring Boot', level: 72, icon: '🍃' },
      { name: 'MongoDB', level: 84, icon: '🍃' },
    ],
  },
  {
    label: 'ML & AI',
    color: '#10b981',
    skills: [
      { name: 'Python', level: 90, icon: '🐍' },
      { name: 'OpenCV', level: 80, icon: '👁️' },
      { name: 'MediaPipe', level: 78, icon: '🤖' },
      { name: 'Scikit-learn', level: 72, icon: '📊' },
    ],
  },
  {
    label: 'DevOps & Cloud',
    color: '#f472b6',
    skills: [
      { name: 'Docker', level: 78, icon: '🐳' },
      { name: 'Apache Kafka', level: 75, icon: '🔗' },
      { name: 'AWS', level: 65, icon: '☁️' },
      { name: 'Git / GitHub', level: 92, icon: '🐙' },
    ],
  },
];

const floatingTech = ['React', 'Node', 'Python', 'Docker', 'Kafka', 'AWS', 'MongoDB', 'TypeScript'];
const floatingColors = ['#61dafb', '#68a063', '#f7cc42', '#2496ed', '#231f20', '#ff9900', '#47a248', '#3178c6'];

function SkillBar({ name, level, color, icon, delay }: {
  name: string; level: number; color: string; icon: string; delay: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="space-y-2.5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-sm">{icon}</span>
          <span className="text-sm font-medium" style={{ color: 'var(--text-primary)', fontFamily: 'Inter, sans-serif' }}>
            {name}
          </span>
        </div>
        <span className="text-xs" style={{ color, fontFamily: 'JetBrains Mono, monospace' }}>
          {level}%
        </span>
      </div>
      <div className="h-1 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.04)' }}>
        <motion.div
          className="h-full rounded-full"
          style={{ background: color }}
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1.1, delay: delay + 0.2, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  );
}

export default function SkillsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="skills" className="section-py relative">
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(139,92,246,0.04) 0%, transparent 70%)',
          filter: 'blur(100px)',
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
          <span className="section-label">04 / SKILLS</span>
          <h2 className="section-title">
            Technical{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #00f5ff, #8b5cf6)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Expertise
            </span>
          </h2>
        </motion.div>

        {/* Skill grids */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
          {skillCategories.map((cat, ci) => (
            <motion.div
              key={cat.label}
              initial={{ opacity: 0, y: 32 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: ci * 0.1, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="p-8 rounded-2xl"
              style={{
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.05)',
              }}
            >
              {/* Category label */}
              <div className="flex items-center gap-3 mb-7">
                <div
                  className="w-1.5 h-7 rounded-full"
                  style={{ background: cat.color }}
                />
                <h3
                  className="text-base font-semibold"
                  style={{ fontFamily: 'Space Grotesk, sans-serif', color: 'var(--text-primary)' }}
                >
                  {cat.label}
                </h3>
              </div>

              <div className="space-y-5">
                {cat.skills.map((skill, si) => (
                  <SkillBar
                    key={skill.name}
                    {...skill}
                    color={cat.color}
                    delay={ci * 0.1 + si * 0.07}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Also comfortable with */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-center"
        >
          <div className="section-label mb-6" style={{ display: 'block' }}>
            ALSO COMFORTABLE WITH
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {floatingTech.map((tech, i) => (
              <motion.div
                key={tech}
                className="px-4 py-2 rounded-full text-xs font-medium"
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: `1px solid ${floatingColors[i]}20`,
                  color: floatingColors[i],
                  fontFamily: 'JetBrains Mono, monospace',
                }}
                animate={{ y: [0, i % 2 === 0 ? -3 : 3, 0] }}
                transition={{ duration: 4 + i * 0.4, repeat: Infinity, ease: 'easeInOut' }}
                whileHover={{ scale: 1.06 }}
              >
                {tech}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
