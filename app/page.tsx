import { LanguageProvider } from '@/context/LanguageContext'
import Cursor from '@/components/Cursor'
import SmoothScroll from '@/components/SmoothScroll'
import CosmosCanvas from '@/components/CosmosCanvas'
import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Projects from '@/components/Projects'
import Blog from '@/components/Blog'
import SnakeGame from '@/components/SnakeGame'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <LanguageProvider>
      <Cursor />
      <SmoothScroll>
        <CosmosCanvas />
        <Nav />
        <main>
          <Hero />
          <div className="cosmic-divider" />
          <About />
          <div className="cosmic-divider" />
          <Projects />
          <div className="cosmic-divider" />
          <Blog />
          <div className="cosmic-divider" />
          <SnakeGame />
          <div className="cosmic-divider" />
          <Contact />
        </main>
        <Footer />
      </SmoothScroll>
    </LanguageProvider>
  )
}
