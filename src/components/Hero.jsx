import { useRef } from 'react'
import { profile } from '../data.js'
import { useTypewriter } from '../hooks.js'
import { GitHubIcon, LinkedInIcon, LeetCodeIcon, MailIcon, DownloadIcon } from './Icons.jsx'

function TypedRole() {
  const role = useTypewriter(profile.roles)
  return (
    <>
      <span className="grad-text">{role}</span>
      <span className="caret">|</span>
    </>
  )
}

export default function Hero({ ready }) {
  const card = useRef(null)

  const onMove = (e) => {
    const r = card.current.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    card.current.style.transform = `rotateY(${x * 18}deg) rotateX(${-y * 18}deg)`
  }
  const onLeave = () => { card.current.style.transform = '' }

  return (
    <section id="home" className={`hero ${ready ? 'hero--ready' : ''}`}>
      <div className="hero__text">
        <p className="hero__hello mono">
          <span className="wave">👋</span> Hi, my name is
        </p>
        <h1 className="hero__name">
          {profile.name.split(' ').map((w, i) => (
            <span key={i} className="hero__word" style={{ '--d': `${i * 120}ms` }}>
              {w}&nbsp;
            </span>
          ))}
        </h1>
        <h3 className="hero__role">
          I'm a <TypedRole />
        </h3>
        <p className="hero__blurb">
          I build enterprise-grade REST APIs, sleek Angular & React front ends, event-driven
          serverless backends on AWS — and Generative AI features that actually ship.
        </p>
        <div className="hero__cta">
          <a href="#projects" className="btn btn--primary">
            View my work <span>→</span>
          </a>
          <a href={profile.resume} className="btn btn--outline" download="Akshat_Kumar_Shrivastava_Resume.pdf">
            <DownloadIcon /> Download Resume
          </a>
        </div>
        <div className="hero__socials">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GitHubIcon /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedInIcon /></a>
          <a href={profile.leetcode} target="_blank" rel="noreferrer" aria-label="LeetCode"><LeetCodeIcon /></a>
          <a href={`mailto:${profile.email}`} aria-label="Email"><MailIcon /></a>
        </div>
      </div>

      <div className="hero__visual">
        <div className="hero__photo-wrap" onMouseMove={onMove} onMouseLeave={onLeave}>
          <div className="hero__ring" />
          <div className="hero__ring hero__ring--2" />
          <div className="hero__photo" ref={card}>
            <div className="hero__photo-bg" />
            <div className="hero__photo-clip">
              <img src={profile.photo} alt="Akshat Kumar Shrivastava" width="720" height="818" fetchpriority="high" />
            </div>
          </div>
          <div className="float-badge float-badge--1">🐍 Python</div>
          <div className="float-badge float-badge--2">☁️ AWS</div>
          <div className="float-badge float-badge--3">🤖 GenAI</div>
          <div className="float-badge float-badge--4">🅰️ Angular</div>
        </div>
      </div>

      <a href="#about" className="scroll-hint" aria-label="Scroll down">
        <span className="scroll-hint__mouse"><i /></span>
        <span className="mono">scroll</span>
      </a>
    </section>
  )
}
