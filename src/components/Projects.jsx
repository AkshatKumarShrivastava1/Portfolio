import { useRef } from 'react'
import { projects, profile } from '../data.js'
import SectionTitle from './SectionTitle.jsx'
import Reveal from './Reveal.jsx'
import { GitHubIcon } from './Icons.jsx'

function ProjectCard({ p, i }) {
  const ref = useRef(null)
  const onMove = (e) => {
    const el = ref.current
    const r = el.getBoundingClientRect()
    const x = e.clientX - r.left, y = e.clientY - r.top
    el.style.setProperty('--mx', `${x}px`)
    el.style.setProperty('--my', `${y}px`)
    el.style.transform = `perspective(900px) rotateY(${(x / r.width - 0.5) * 10}deg) rotateX(${-(y / r.height - 0.5) * 10}deg) translateY(-6px)`
  }
  const onLeave = () => { ref.current.style.transform = '' }

  return (
    <Reveal delay={i * 120}>
      <article ref={ref} className="project tilt" onMouseMove={onMove} onMouseLeave={onLeave} style={{ '--g': p.gradient }}>
        <div className="project__glow" />
        <div className="project__top">
          <span className="project__emoji">{p.emoji}</span>
          <a href={profile.github} target="_blank" rel="noreferrer" className="project__link" aria-label="GitHub">
            <GitHubIcon />
          </a>
        </div>
        <h3 className="project__title">{p.title}</h3>
        <p className="project__tag">{p.tagline}</p>
        <div className="project__metric">
          <strong>{p.metric.value}</strong>
          <span>{p.metric.label}</span>
        </div>
        <ul className="project__points">
          {p.points.map((pt) => <li key={pt}>{pt}</li>)}
        </ul>
        <div className="chips">
          {p.stack.map((t) => <span key={t} className="chip">{t}</span>)}
        </div>
      </article>
    </Reveal>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section">
      <SectionTitle num="04" title="Featured Projects" sub="Hover the cards ✨" />
      <div className="projects">
        {projects.map((p, i) => <ProjectCard key={p.title} p={p} i={i} />)}
      </div>
    </section>
  )
}
