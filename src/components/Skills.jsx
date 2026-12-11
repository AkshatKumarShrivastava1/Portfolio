import { useState } from 'react'
import { skills } from '../data.js'
import SectionTitle from './SectionTitle.jsx'
import Reveal from './Reveal.jsx'

export default function Skills() {
  const [filter, setFilter] = useState('All')
  const groups = ['All', ...skills.map((s) => s.group)]
  const shown = filter === 'All' ? skills : skills.filter((s) => s.group === filter)

  return (
    <section id="skills" className="section">
      <SectionTitle num="02" title="Tech Stack" sub="Tap a category to filter" />
      <Reveal className="filters">
        {groups.map((g) => (
          <button key={g} className={`filter ${filter === g ? 'filter--on' : ''}`} onClick={() => setFilter(g)}>
            {g}
          </button>
        ))}
      </Reveal>
      <div className="skills" key={filter}>
        {shown.map((s, i) => (
          <div key={s.group} className="skill-card glass pop" style={{ animationDelay: `${i * 70}ms` }}>
            <div className="skill-card__head">
              <span className="skill-card__icon">{s.icon}</span>
              <h3>{s.group}</h3>
            </div>
            <div className="chips">
              {s.items.map((it, j) => (
                <span key={it} className="chip" style={{ animationDelay: `${i * 70 + j * 40}ms` }}>{it}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[...Array(2)].map((_, k) => (
            <span key={k}>
              {skills.flatMap((s) => s.items).slice(0, 30).map((it) => (
                <em key={it + k}>{it} <b>✦</b></em>
              ))}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
