'use client';

import { useRef } from 'react';
import { motion } from 'framer-motion';

const TICKER_ITEMS = [
  'Full Stack Developer',
  'MERN Stack',
  'Machine Learning',
  'AWS',
  'Docker',
  'Kafka',
  'REST APIs',
  'Microservices',
  'Computer Vision',
  'OpenCV',
  'React.js',
  'Node.js',
  'TypeScript',
  'MongoDB',
  'Spring Boot',
  'Distributed Systems',
  'Python',
  'MediaPipe',
  'PostgreSQL',
  'Redis',
];

// Separator dot between items
const SEP = '◆';

// Build a single pass of the text
const tickerContent = TICKER_ITEMS.map(item => `${item}  ${SEP}  `).join('');

export default function TechTicker() {
  const hovered = useRef(false);

  return (
    <div
      className="relative w-full overflow-hidden py-4 select-none"
      style={{
        background: 'rgba(255,255,255,0.01)',
        borderTop: '1px solid rgba(255,255,255,0.04)',
        borderBottom: '1px solid rgba(255,255,255,0.04)',
        zIndex: 10,
        position: 'relative',
      }}
    >
      {/* Left fade */}
      <div
        className="absolute left-0 top-0 bottom-0 w-24 pointer-events-none"
        style={{
          background: 'linear-gradient(to right, var(--bg-primary), transparent)',
          zIndex: 2,
        }}
      />
      {/* Right fade */}
      <div
        className="absolute right-0 top-0 bottom-0 w-24 pointer-events-none"
        style={{
          background: 'linear-gradient(to left, var(--bg-primary), transparent)',
          zIndex: 2,
        }}
      />

      {/* Scrolling track */}
      <div
        className="flex items-center whitespace-nowrap"
        style={{
          animation: 'ticker-scroll 55s linear infinite',
          willChange: 'transform',
        }}
        onMouseEnter={() => { hovered.current = true; }}
        onMouseLeave={() => { hovered.current = false; }}
      >
        {/* Duplicate content 3× to ensure seamless loop */}
        {[0, 1, 2].map(copy => (
          <span key={copy} className="flex items-center">
            {TICKER_ITEMS.map((item, idx) => (
              <span key={`${copy}-${idx}`} className="inline-flex items-center">
                <motion.span
                  className="text-xs font-medium cursor-default"
                  style={{
                    fontFamily: 'JetBrains Mono, monospace',
                    color: 'rgba(255,255,255,0.3)',
                    letterSpacing: '0.08em',
                    padding: '0 6px',
                  }}
                  whileHover={{
                    color: 'rgba(0,245,255,0.8)',
                    scale: 1.05,
                  }}
                  transition={{ duration: 0.15 }}
                >
                  {item}
                </motion.span>
                <span
                  style={{
                    color: 'rgba(255,255,255,0.12)',
                    fontSize: '0.4rem',
                    padding: '0 12px',
                  }}
                >
                  {SEP}
                </span>
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}
