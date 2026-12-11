import { useEffect, useRef, useState } from 'react'
import Loader from './components/Loader.jsx'
import Cursor from './components/Cursor.jsx'
import ParticleField from './components/ParticleField.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Experience from './components/Experience.jsx'
import Projects from './components/Projects.jsx'
import Education from './components/Education.jsx'
import Contact from './components/Contact.jsx'

export default function App() {
  const [loading, setLoading] = useState(true)
  const bar = useRef(null)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 600)
    return () => clearTimeout(t)
  }, [])

  // Update the progress bar directly (no React re-render), at most once per frame.
  useEffect(() => {
    let ticking = false
    const update = () => {
      const h = document.documentElement
      const max = h.scrollHeight - h.clientHeight
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? h.scrollTop / max : 0})`
      ticking = false
    }
    const onScroll = () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update) }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <Loader done={!loading} />
      <div className="scroll-progress" ref={bar} />
      <Cursor />
      <ParticleField />
      <div className="bg-blobs" aria-hidden="true">
        <span /><span /><span />
      </div>
      <Navbar />
      <main>
        <Hero ready={!loading} />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      <footer className="footer">
        <p>
          Designed & built by <span className="grad-text">Akshat Kumar Shrivastava</span> · {new Date().getFullYear()}
        </p>
        <a href="#home" className="to-top" aria-label="Back to top">↑</a>
      </footer>
    </>
  )
}
