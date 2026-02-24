'use client'
import { motion } from 'framer-motion'
import { useReveal } from '@/hooks/useReveal'
import { useLang } from '@/context/LanguageContext'
import { t } from '@/lib/translations'

export default function Blog() {
  const { ref, visible } = useReveal()
  const { lang } = useLang()
  const tx = t[lang].blog

  return (
    <section
      id="blog"
      style={{
        background: 'linear-gradient(to bottom, var(--void), var(--deep))',
        position: 'relative', zIndex: 1,
      }}
    >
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

        <div>
          {tx.posts.map((post, i) => (
            <motion.div
              key={i}
              className="blog-item"
              initial={{ opacity: 0, x: -20 }}
              animate={visible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * i }}
              style={{
                display: 'grid',
                gridTemplateColumns: '120px 1fr auto',
                alignItems: 'center',
                gap: 40,
                padding: '28px 0',
                borderBottom: '1px solid rgba(255,255,255,0.06)',
                cursor: 'pointer',
                transition: 'padding-left 0.3s',
              }}
              onMouseEnter={e => (e.currentTarget.style.paddingLeft = '16px')}
              onMouseLeave={e => (e.currentTarget.style.paddingLeft = '0')}
            >
              <div style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 11, color: 'var(--muted)', letterSpacing: '0.1em',
              }}>{post.date}</div>

              <div style={{
                fontSize: 18, fontWeight: 600, letterSpacing: '-0.01em',
                transition: 'color 0.3s',
              }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--glow-cyan)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--star)')}
              >{post.title}</div>

              <span style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 10, color: 'var(--glow-violet)',
                letterSpacing: '0.15em', textTransform: 'uppercase',
                background: 'rgba(124,58,237,0.1)',
                padding: '4px 10px',
                border: '1px solid rgba(124,58,237,0.2)',
                borderRadius: 2,
                whiteSpace: 'nowrap',
              }}>{post.category}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
