'use client';

import { motion } from 'framer-motion';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="py-12 relative"
      style={{ background: 'var(--bg-primary)', borderTop: '1px solid rgba(255,255,255,0.04)' }}
    >
      <div className="section-container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <span
              className="font-display text-xl font-bold"
              style={{
                fontFamily: 'Space Grotesk, sans-serif',
                background: 'linear-gradient(135deg, #00f5ff, #8b5cf6)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Eshan Saxena
            </span>
          </div>

          {/* Copyright */}
          <p className="text-xs text-center" style={{ color: 'var(--text-muted)', fontFamily: 'JetBrains Mono, monospace' }}>
            © {year} Eshan Saxena. Crafted with ⚡ and lots of ☕
          </p>

          {/* Back to top */}
          <motion.button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 text-xs transition-colors px-4 py-2 rounded-full"
            style={{
              color: 'var(--text-muted)',
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.06)',
              fontFamily: 'JetBrains Mono, monospace',
            }}
            whileHover={{ color: 'var(--accent-cyan)', borderColor: 'rgba(0,245,255,0.3)' }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
            BACK TO TOP
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
