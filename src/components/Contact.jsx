import { useState } from 'react'
import { profile } from '../data.js'
import SectionTitle from './SectionTitle.jsx'
import Reveal from './Reveal.jsx'
import { GitHubIcon, LinkedInIcon, LeetCodeIcon, MailIcon } from './Icons.jsx'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [copied, setCopied] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch { /* clipboard unavailable */ }
  }

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  return (
    <section id="contact" className="section">
      <SectionTitle num="06" title="Let's Build Something" />
      <div className="contact">
        <Reveal className="contact__info" variant="left">
          <p className="lead">
            Whether it's a role, a project, or just a chat about GenAI and serverless — my inbox is always open.
          </p>
          <button className="contact__email glass" onClick={copy}>
            <MailIcon />
            <span>{profile.email}</span>
            <em>{copied ? 'Copied! ✓' : 'Click to copy'}</em>
          </button>
          <a className="contact__line" href={`tel:${profile.phone.replace(/-/g, '')}`}>📞 {profile.phone}</a>
          <p className="contact__line">📍 {profile.location}</p>
          <div className="hero__socials">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GitHubIcon /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedInIcon /></a>
            <a href={profile.leetcode} target="_blank" rel="noreferrer" aria-label="LeetCode"><LeetCodeIcon /></a>
          </div>
        </Reveal>
        <Reveal as="form" className="contact__form glass" variant="right" onSubmit={submit}>
          <label className="field">
            <input required value={form.name} onChange={set('name')} placeholder=" " />
            <span>Your name</span>
          </label>
          <label className="field">
            <input required type="email" value={form.email} onChange={set('email')} placeholder=" " />
            <span>Your email</span>
          </label>
          <label className="field">
            <textarea required rows="5" value={form.message} onChange={set('message')} placeholder=" " />
            <span>Message</span>
          </label>
          <button type="submit" className="btn btn--primary btn--full">Send message 🚀</button>
        </Reveal>
      </div>
    </section>
  )
}
