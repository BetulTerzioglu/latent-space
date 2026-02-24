'use client'
import { motion } from 'framer-motion'
import { useLang } from '@/context/LanguageContext'
import { t } from '@/lib/translations'

export default function Hero() {
  const { lang } = useLang()
  const tx = t[lang].hero

  return (
    <section
      id="hero"
      style={{
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '0 48px',
        position: 'relative',
        zIndex: 1,
      }}
    >
      {/* Glow orbs */}
      <div style={{
        position: 'absolute', width: 600, height: 600,
        background: 'rgba(37,99,235,0.08)', borderRadius: '50%',
        filter: 'blur(120px)', top: -200, right: -100, pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', width: 400, height: 400,
        background: 'rgba(6,182,212,0.06)', borderRadius: '50%',
        filter: 'blur(120px)', bottom: 100, left: -100, pointerEvents: 'none',
      }} />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
        style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: 11,
          color: 'var(--glow-cyan)',
          letterSpacing: '0.35em',
          textTransform: 'uppercase',
          marginBottom: 24,
        }}
      >
        {tx.tagline}
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        style={{
          fontSize: 'clamp(56px, 8vw, 120px)',
          fontWeight: 800,
          lineHeight: 0.9,
          letterSpacing: '-0.03em',
        }}
      >
        {tx.line1}<br />
        <span className="gradient-text">{tx.line2}</span><br />
        {tx.line3}
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.7 }}
        style={{
          marginTop: 28,
          fontSize: 16,
          color: 'var(--dim)',
          maxWidth: 480,
          lineHeight: 1.7,
          fontWeight: 400,
        }}
      >
        {tx.description}
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        style={{
          position: 'absolute', bottom: 48, left: 48,
          display: 'flex', alignItems: 'center', gap: 12,
          fontFamily: "'Space Mono', monospace",
          fontSize: 10, color: 'var(--muted)',
          letterSpacing: '0.2em', textTransform: 'uppercase',
        }}
      >
        <div style={{
          width: 40, height: 1,
          background: 'linear-gradient(to right, var(--glow-cyan), transparent)',
        }} />
        {tx.scroll}
      </motion.div>
    </section>
  )
}
