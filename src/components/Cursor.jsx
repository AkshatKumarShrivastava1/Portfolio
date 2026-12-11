import { useEffect, useRef } from 'react'

/** Dot + trailing ring. The animation loop only runs while the ring is catching up. */
export default function Cursor() {
  const dot = useRef(null)
  const ring = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    let x = -100, y = -100, rx = x, ry = y, raf = 0
    dot.current.style.transform = ring.current.style.transform = 'translate3d(-100px, -100px, 0)'
    const loop = () => {
      rx += (x - rx) * 0.2
      ry += (y - ry) * 0.2
      ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`
      raf = Math.abs(x - rx) + Math.abs(y - ry) > 0.5 ? requestAnimationFrame(loop) : 0
    }
    const move = (e) => {
      x = e.clientX; y = e.clientY
      dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`
      if (!raf) raf = requestAnimationFrame(loop)
    }
    let hot = false
    const over = (e) => {
      const h = !!e.target.closest('a, button, .tilt, .chip')
      if (h !== hot) { hot = h; ring.current.classList.toggle('cursor-ring--hot', h) }
    }
    window.addEventListener('mousemove', move, { passive: true })
    window.addEventListener('mouseover', over, { passive: true })
    document.body.classList.add('has-cursor')
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseover', over)
      document.body.classList.remove('has-cursor')
    }
  }, [])

  return (
    <>
      <div ref={ring} className="cursor-ring" />
      <div ref={dot} className="cursor-dot" />
    </>
  )
}
