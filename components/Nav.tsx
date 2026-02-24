'use client'
import { useEffect, useState } from 'react'
import { useLang } from '@/context/LanguageContext'
import { t } from '@/lib/translations'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const { lang, toggleLang } = useLang()
  const tx = t[lang].nav

  const links = [
    { href: '#about', label: tx.about },
    { href: '#projects', label: tx.research },
    { href: '#blog', label: tx.writing },
    { href: '#game', label: tx.play },
    { href: '#contact', label: tx.contact },
  ]

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <nav
      style={{
        position: 'fixed', top: 0, left: 0, right: 0,
        zIndex: 100,
        padding: '20px 48px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        background: scrolled
          ? 'rgba(2,4,8,0.85)'
          : 'linear-gradient(to bottom, rgba(2,4,8,0.9), transparent)',
        backdropFilter: scrolled ? 'blur(12px)' : 'blur(4px)',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.05)' : 'none',
        transition: 'all 0.4s ease',
      }}
    >
      <div style={{
        fontFamily: "'Space Mono', monospace",
        fontSize: 13,
        color: 'var(--glow-cyan)',
        letterSpacing: '0.2em',
        textTransform: 'uppercase',
      }}>
        ∿ Latent Space
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 36 }}>
        <ul style={{ display: 'flex', gap: 36, listStyle: 'none', margin: 0, padding: 0 }}>
          {links.map(link => (
            <li key={link.href}>
              <a
                href={link.href}
                style={{
                  color: 'var(--dim)',
                  textDecoration: 'none',
                  fontSize: 12,
                  fontFamily: "'Space Mono', monospace",
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  transition: 'color 0.3s',
                  position: 'relative',
                }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--star)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--dim)')}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Language Toggle */}
        <button
          onClick={toggleLang}
          style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: 11,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: 'var(--glow-cyan)',
            background: 'transparent',
            border: '1px solid rgba(6,182,212,0.4)',
            borderRadius: 3,
            padding: '6px 14px',
            cursor: 'pointer',
            transition: 'all 0.3s',
            display: 'flex',
            alignItems: 'center',
            gap: 6,
          }}
          onMouseEnter={e => {
            const el = e.currentTarget as HTMLButtonElement
            el.style.background = 'rgba(6,182,212,0.1)'
            el.style.borderColor = 'var(--glow-cyan)'
            el.style.boxShadow = '0 0 16px rgba(6,182,212,0.2)'
          }}
          onMouseLeave={e => {
            const el = e.currentTarget as HTMLButtonElement
            el.style.background = 'transparent'
            el.style.borderColor = 'rgba(6,182,212,0.4)'
            el.style.boxShadow = 'none'
          }}
        >
          <span style={{ opacity: lang === 'en' ? 1 : 0.4, transition: 'opacity 0.3s' }}>EN</span>
          <span style={{ color: 'var(--muted)' }}>/</span>
          <span style={{ opacity: lang === 'tr' ? 1 : 0.4, transition: 'opacity 0.3s' }}>TR</span>
        </button>
      </div>
    </nav>
  )
}
