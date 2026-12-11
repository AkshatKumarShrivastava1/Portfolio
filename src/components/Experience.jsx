import { experience } from '../data.js'
import SectionTitle from './SectionTitle.jsx'
import Reveal from './Reveal.jsx'

export default function Experience() {
  return (
    <section id="experience" className="section">
      <SectionTitle num="03" title="Experience" />
      <div className="timeline">
        {experience.map((job) => (
          <div key={job.company} className="timeline__item">
            <span className="timeline__dot" />
            <Reveal className="job glass" variant="right">
              <div className="job__head">
                <div>
                  <h3>{job.role} <span className="grad-text">@ {job.company}</span></h3>
                  <p className="job__client">{job.client}</p>
                </div>
                <span className="job__period mono">{job.period}</span>
              </div>
              <ul className="job__points">
                {job.points.map((p, i) => (
                  <Reveal as="li" key={i} delay={150 + i * 110} variant="left">{p}</Reveal>
                ))}
              </ul>
              <div className="chips">
                {job.stack.map((t) => <span key={t} className="chip chip--solid">{t}</span>)}
              </div>
            </Reveal>
          </div>
        ))}
        <div className="timeline__item">
          <span className="timeline__dot timeline__dot--muted" />
          <Reveal className="job job--small glass" variant="right">
            <h3>B.Tech, Information Technology</h3>
            <p className="job__client">Acropolis Institute of Technology and Research · 2021 — 2025</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
