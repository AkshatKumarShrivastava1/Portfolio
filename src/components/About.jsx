import { profile, stats } from '../data.js'
import { useCountUp, useReveal } from '../hooks.js'
import SectionTitle from './SectionTitle.jsx'
import Reveal from './Reveal.jsx'

function Stat({ value, suffix, label, delay }) {
  const [ref, visible] = useReveal(0.4)
  const n = useCountUp(value, visible)
  return (
    <div ref={ref} className={`stat reveal reveal--up ${visible ? 'in' : ''}`} style={{ transitionDelay: `${delay}ms` }}>
      <span className="stat__num grad-text">{n}{suffix}</span>
      <span className="stat__label">{label}</span>
    </div>
  )
}

export default function About() {
  return (
    <section id="about" className="section">
      <SectionTitle num="01" title="About Me" />
      <div className="about">
        <Reveal className="about__text glass" variant="left">
          <p className="lead">{profile.summary}</p>
          <p>
            I graduated with a <strong>B.Tech in Information Technology (2025)</strong> and currently work at{' '}
            <strong className="grad-text">Cron Labs</strong>, building software for a global enterprise client.
            I love turning fuzzy problems into clean APIs, smooth interfaces and AI-powered automations.
          </p>
          <div className="about__meta">
            <span>📍 {profile.location}</span>
            <span>💼 Open to opportunities</span>
          </div>
          <div className="terminal">
            <div className="terminal__bar"><i /><i /><i /><span className="mono">akshat@dev:~</span></div>
            <pre className="mono">
<span className="t-p">$</span> whoami{'\n'}
<span className="t-o">full-stack engineer · genai tinkerer</span>{'\n'}
<span className="t-p">$</span> cat stack.txt{'\n'}
<span className="t-o">python django angular react aws langchain</span>{'\n'}
<span className="t-p">$</span> <span className="caret">▌</span>
            </pre>
          </div>
        </Reveal>
        <div className="about__stats">
          {stats.map((s, i) => <Stat key={s.label} {...s} delay={i * 120} />)}
        </div>
      </div>
    </section>
  )
}
