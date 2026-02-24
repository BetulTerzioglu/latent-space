'use client'
import { motion } from 'framer-motion'
import { useReveal } from '@/hooks/useReveal'
import { useLang } from '@/context/LanguageContext'
import { t } from '@/lib/translations'

export default function Projects() {
  const { ref, visible } = useReveal()
  const { lang } = useLang()
  const tx = t[lang].projects

  return (
    <section id="projects" style={{ background: 'var(--void)', position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '120px 48px' }}>
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="section-label">{tx.label}</div>
          <h2 style={{
            fontSize: 'clamp(36px, 5vw, 72px)',
            fontWeight: 800, letterSpacing: '-0.02em',
            lineHeight: 1, marginBottom: 60,
          }}>
            {tx.heading1}<br />{tx.heading2}
          </h2>
        </motion.div>

        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 2,
        }}>
          {tx.items.map((p, i) => (
            <motion.div
              key={p.num}
              className="project-card"
              initial={{ opacity: 0, y: 40 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 * i }}
              style={{
                position: 'relative', padding: 40,
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.06)',
                overflow: 'hidden', cursor: 'pointer',
                transition: 'background 0.4s',
              }}
              onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.04)')}
              onMouseLeave={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.02)')}
            >
              {/* Top accent bar */}
              <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, height: 2,
                background: 'linear-gradient(to right, var(--glow-blue), var(--glow-cyan))',
                transform: 'scaleX(0)', transformOrigin: 'left',
                transition: 'transform 0.4s ease',
              }}
                onMouseEnter={e => (e.currentTarget.style.transform = 'scaleX(1)')}
              />

              <div style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 11, color: 'var(--muted)',
                marginBottom: 24, letterSpacing: '0.2em',
              }}>{p.num}</div>

              <h3 style={{
                fontSize: 22, fontWeight: 700,
                marginBottom: 12, letterSpacing: '-0.01em',
              }}>{p.title}</h3>

              <p style={{
                fontSize: 14, color: 'var(--dim)',
                lineHeight: 1.7, marginBottom: 24,
              }}>{p.desc}</p>

              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {p.tags.map(tag => (
                  <span key={tag} style={{
                    padding: '4px 10px',
                    background: 'rgba(37,99,235,0.15)',
                    border: '1px solid rgba(37,99,235,0.3)',
                    borderRadius: 2,
                    fontFamily: "'Space Mono', monospace",
                    fontSize: 10, color: '#60a5fa',
                    letterSpacing: '0.1em',
                  }}>{tag}</span>
                ))}
              </div>

              <div style={{
                position: 'absolute', bottom: 40, right: 40,
                fontSize: 20, color: 'var(--muted)',
                transition: 'all 0.3s',
              }}>↗</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
