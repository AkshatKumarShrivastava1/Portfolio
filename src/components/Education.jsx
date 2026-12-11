import { education, certifications } from '../data.js'
import SectionTitle from './SectionTitle.jsx'
import Reveal from './Reveal.jsx'

export default function Education() {
  return (
    <section id="education" className="section">
      <SectionTitle num="05" title="Education & Certifications" />
      <div className="edu">
        <Reveal className="edu__card glass" variant="left">
          <span className="edu__icon">🎓</span>
          <h3>{education.degree}</h3>
          <p className="edu__school">{education.school}</p>
          <div className="edu__row">
            <span className="mono">{education.period}</span>
            <span className="edu__cgpa">CGPA <strong className="grad-text">{education.cgpa}</strong></span>
          </div>
        </Reveal>
        <div className="certs">
          {certifications.map((c, i) => (
            <Reveal key={c.name} className="cert glass" delay={i * 100} variant="right">
              <span className="cert__badge">🏅</span>
              <div>
                <h4>{c.name}</h4>
                <p>{c.issuer}{c.date ? ` · ${c.date}` : ''}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
