'use client'
import { useLang } from '@/context/LanguageContext'
import { t } from '@/lib/translations'

export default function Footer() {
  const { lang } = useLang()
  const tx = t[lang].footer

  return (
    <footer style={{
      position: 'relative', zIndex: 1,
      padding: '24px 48px',
      borderTop: '1px solid rgba(255,255,255,0.04)',
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      background: 'var(--black)',
    }}>
      <p style={{
        fontFamily: "'Space Mono', monospace",
        fontSize: 10, color: 'var(--muted)', letterSpacing: '0.15em',
      }}>
        © {new Date().getFullYear()} — The Latent Space
      </p>
      <p style={{
        fontFamily: "'Space Mono', monospace",
        fontSize: 10, color: 'var(--muted)', letterSpacing: '0.15em',
      }}>
        {tx.built}
      </p>
    </footer>
  )
}
