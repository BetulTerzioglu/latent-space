# The Latent Space — Personal Portfolio

Dark & Cosmic AI researcher portfolio built with Next.js 14, Framer Motion, and canvas particles.

## Quick Start

```bash
# 1. Bağımlılıkları yükle
npm install

# 2. Geliştirme sunucusunu başlat
npm run dev

# 3. Tarayıcıda aç
# http://localhost:3000
```

## Project Structure

```
latent-space/
├── app/
│   ├── layout.tsx          # Root layout + metadata
│   ├── page.tsx            # Main page (tüm section'ları birleştirir)
│   └── globals.css         # Design tokens + base styles
├── components/
│   ├── Cursor.tsx          # Custom glow cursor
│   ├── SmoothScroll.tsx    # Lenis smooth scroll wrapper
│   ├── CosmosCanvas.tsx    # Particle + star background
│   ├── Nav.tsx             # Sticky navigation
│   ├── Hero.tsx            # Hero section
│   ├── About.tsx           # About + skills
│   ├── Projects.tsx        # Research projects grid
│   ├── Blog.tsx            # Writing list
│   ├── SnakeGame.tsx       # Neural Snake game
│   ├── Contact.tsx         # Contact + CV download
│   └── Footer.tsx          # Footer
├── hooks/
│   └── useReveal.ts        # Scroll intersection observer hook
└── public/
    └── cv.pdf              # CV dosyanı buraya ekle
```

## Kişiselleştirme

### İçerik güncelleme
- `components/Hero.tsx` — İsim ve tagline
- `components/About.tsx` — Bio ve skills listesi
- `components/Projects.tsx` — Proje kartları
- `components/Blog.tsx` — Yazı listesi
- `components/Contact.tsx` — Sosyal medya linkleri

### CV eklemek
`public/cv.pdf` dosyasını kendi CV'nle değiştir.

### Renkleri değiştirmek
`app/globals.css` içindeki `:root` değişkenlerini güncelle.

## Deploy (Vercel)

```bash
npm install -g vercel
vercel
```

Ya da GitHub'a push edip vercel.com üzerinden import et — otomatik deploy olur.
