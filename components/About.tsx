'use client'
import { motion } from 'framer-motion'
import { useReveal } from '@/hooks/useReveal'
import { useLang } from '@/context/LanguageContext'
import { t } from '@/lib/translations'

export default function About() {
  const { ref, visible } = useReveal()
  const { lang } = useLang()
  const tx = t[lang].about

  return (
    <section
      id="about"
      style={{
        background: 'linear-gradient(to bottom, transparent, var(--deep), var(--void))',
        position: 'relative', zIndex: 1,
      }}
    >
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '120px 48px' }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          ref={ref}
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

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80 }}>
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {tx.bio.map((text, i) => (
              <p key={i} style={{
                color: 'var(--dim)', lineHeight: 1.9, fontSize: 15,
                marginBottom: 20, fontWeight: 400,
              }}>
                {i === 0 ? (
                  <>
                    {text.split(tx.bioHighlights[0])[0]}
                    <strong style={{ color: 'var(--star)', fontWeight: 600 }}>{tx.bioHighlights[0]}</strong>
                    {text.split(tx.bioHighlights[0])[1]}
                  </>
                ) : i === 1 ? (
                  <>
                    {text.split(tx.bioHighlights[1])[0]}
                    <strong style={{ color: 'var(--star)', fontWeight: 600 }}>{tx.bioHighlights[1]}</strong>
                    {text.split(tx.bioHighlights[1])[1]}
                  </>
                ) : text}
              </p>
            ))}

            <div style={{
              borderLeft: '2px solid var(--glow-violet)',
              paddingLeft: 24, marginTop: 40,
            }}>
              <p style={{
                fontFamily: "'Space Mono', monospace", fontSize: 14,
                color: 'rgba(124,58,237,0.8)', lineHeight: 1.8, fontStyle: 'italic',
                whiteSpace: 'pre-line',
              }}>
                {tx.quote}
              </p>
            </div>
          </motion.div>

          {/* Skills */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <p style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: 10, color: 'var(--dim)',
              letterSpacing: '0.3em', textTransform: 'uppercase',
              marginBottom: 20,
            }}>
              {tx.areasLabel}
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              {tx.skills.map(skill => (
                <div
                  key={skill}
                  className="skill-chip"
                  style={{
                    padding: '10px 16px',
                    border: '1px solid var(--muted)',
                    borderRadius: 4,
                    fontFamily: "'Space Mono', monospace",
                    fontSize: 11, color: 'var(--dim)',
                    letterSpacing: '0.1em',
                    background: 'rgba(255,255,255,0.02)',
                    cursor: 'default',
                    transition: 'all 0.3s',
                  }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLDivElement
                    el.style.borderColor = 'var(--glow-cyan)'
                    el.style.color = 'var(--glow-cyan)'
                    el.style.background = 'rgba(6,182,212,0.05)'
                    el.style.boxShadow = '0 0 20px rgba(6,182,212,0.1)'
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLDivElement
                    el.style.borderColor = 'var(--muted)'
                    el.style.color = 'var(--dim)'
                    el.style.background = 'rgba(255,255,255,0.02)'
                    el.style.boxShadow = 'none'
                  }}
                >
                  {skill}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
