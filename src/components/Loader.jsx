export default function Loader({ done }) {
  return (
    <div className={`loader ${done ? 'loader--done' : ''}`} aria-hidden={done}>
      <div className="loader__logo">
        <span>A</span><span>K</span><span>S</span>
      </div>
      <div className="loader__bar"><i /></div>
    </div>
  )
}
