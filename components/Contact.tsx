'use client'
import { motion } from 'framer-motion'
import { useReveal } from '@/hooks/useReveal'
import { useLang } from '@/context/LanguageContext'
import { t } from '@/lib/translations'

const links = [
  { icon: '✉', label: 'Email', href: 'mailto:your@email.com' },
  { icon: '◈', label: 'GitHub', href: 'https://github.com/yourusername' },
  { icon: '◉', label: 'Twitter', href: 'https://twitter.com/yourusername' },
  { icon: '◎', label: 'Scholar', href: 'https://scholar.google.com' },
  { icon: '◌', label: 'LinkedIn', href: 'https://linkedin.com/in/yourusername' },
]

export default function Contact() {
  const { ref, visible } = useReveal()
  const { lang } = useLang()
  const tx = t[lang].contact

  return (
    <section
      id="contact"
      style={{
        background: 'linear-gradient(to bottom, var(--deep), var(--black))',
        textAlign: 'center',
        position: 'relative', zIndex: 1,
      }}
    >
      <div style={{ maxWidth: 600, margin: '0 auto', padding: '120px 48px' }}>
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="section-label" style={{ justifyContent: 'center' }}>{tx.label}</div>

          <h2 style={{
            fontSize: 'clamp(40px, 6vw, 80px)',
            fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1,
            marginBottom: 24,
          }}>
            {tx.heading}
          </h2>

          <p style={{
            color: 'var(--dim)', fontSize: 15, lineHeight: 1.8, marginBottom: 48,
          }}>
            {tx.description}
          </p>

          <div style={{
            display: 'flex', gap: 16, justifyContent: 'center',
            flexWrap: 'wrap', marginBottom: 48,
          }}>
            {links.map(link => (
              <a
                key={link.label}
                href={link.href}
                style={{
                  display: 'flex', alignItems: 'center', gap: 8,
                  padding: '12px 24px',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: 'var(--dim)',
                  textDecoration: 'none',
                  fontFamily: "'Space Mono', monospace",
                  fontSize: 11, letterSpacing: '0.15em', textTransform: 'uppercase',
                  transition: 'all 0.3s', borderRadius: 2,
                }}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLAnchorElement
                  el.style.borderColor = 'var(--glow-cyan)'
                  el.style.color = 'var(--glow-cyan)'
                  el.style.background = 'rgba(6,182,212,0.05)'
                  el.style.boxShadow = '0 0 24px rgba(6,182,212,0.1)'
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLAnchorElement
                  el.style.borderColor = 'rgba(255,255,255,0.1)'
                  el.style.color = 'var(--dim)'
                  el.style.background = 'transparent'
                  el.style.boxShadow = 'none'
                }}
              >
                {link.icon} {link.label}
              </a>
            ))}
          </div>

          <a
            href="/cv.pdf"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 10,
              padding: '16px 40px',
              background: 'linear-gradient(135deg, var(--glow-blue), var(--glow-violet))',
              color: 'white', textDecoration: 'none',
              fontFamily: "'Space Mono', monospace",
              fontSize: 12, letterSpacing: '0.2em', textTransform: 'uppercase',
              borderRadius: 2, transition: 'all 0.3s',
              boxShadow: '0 0 40px rgba(37,99,235,0.3)',
            }}
            onMouseEnter={e => {
              const el = e.currentTarget as HTMLAnchorElement
              el.style.boxShadow = '0 0 60px rgba(37,99,235,0.5)'
              el.style.transform = 'translateY(-2px)'
            }}
            onMouseLeave={e => {
              const el = e.currentTarget as HTMLAnchorElement
              el.style.boxShadow = '0 0 40px rgba(37,99,235,0.3)'
              el.style.transform = 'translateY(0)'
            }}
          >
            {tx.cvButton}
          </a>
        </motion.div>
      </div>
    </section>
  )
}
