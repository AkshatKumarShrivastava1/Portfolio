import Reveal from './Reveal.jsx'

export default function SectionTitle({ num, title, sub }) {
  return (
    <Reveal className="section-title">
      <span className="mono section-title__num">{num}.</span>
      <h2>{title}</h2>
      <span className="section-title__line" />
      {sub && <p className="section-title__sub">{sub}</p>}
    </Reveal>
  )
}
