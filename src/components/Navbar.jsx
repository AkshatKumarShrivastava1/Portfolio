import { useEffect, useState } from 'react'
import ThemeSwitcher from './ThemeSwitcher.jsx'

const links = ['home', 'about', 'skills', 'experience', 'projects', 'education', 'contact']

export default function Navbar() {
  const [active, setActive] = useState('home')
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    let last = null
    const onScroll = () => { const s = window.scrollY > 30; if (s !== last) { last = s; setScrolled(s) } }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    links.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => { window.removeEventListener('scroll', onScroll); io.disconnect() }
  }, [])

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <a href="#home" className="nav__logo">
        <span className="grad-text">&lt;Akshat /&gt;</span>
      </a>
      <nav className={`nav__links ${open ? 'nav__links--open' : ''}`}>
        {links.map((id, i) => (
          <a
            key={id}
            href={`#${id}`}
            className={active === id ? 'active' : ''}
            onClick={() => setOpen(false)}
            style={{ '--i': i }}
          >
            <span className="mono">0{i}.</span> {id[0].toUpperCase() + id.slice(1)}
          </a>
        ))}
      </nav>
      <div className="nav__right">
        <ThemeSwitcher />
        <button
        className={`nav__burger ${open ? 'is-open' : ''}`}
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
      >
        <span /><span /><span />
        </button>
      </div>
    </header>
  )
}
