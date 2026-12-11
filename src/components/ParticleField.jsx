import { useEffect, useRef } from 'react'

/**
 * Constellation of drifting points that link up and react to the mouse.
 * Tuned for speed: fewer points, squared distances (no sqrt), 1x resolution,
 * ~40fps cap, and it pauses when the tab is hidden.
 */
export default function ParticleField() {
  const canvas = useRef(null)

  useEffect(() => {
    const c = canvas.current
    const ctx = c.getContext('2d', { alpha: true })
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const LINK = 120, LINK2 = LINK * LINK, PUSH2 = 110 * 110
    let w, h, pts, raf, last = 0, rgb = '160 140 255', linkRgb = '124 92 255'
    const readColors = () => {
      const cs = getComputedStyle(document.documentElement)
      rgb = cs.getPropertyValue('--particle').trim() || rgb
      linkRgb = cs.getPropertyValue('--accent-rgb').trim() || linkRgb
      if (reduce) draw()
    }
    const mouse = { x: -9999, y: -9999 }

    const init = () => {
      w = c.width = innerWidth
      h = c.height = innerHeight
      const small = innerWidth < 768
      const count = Math.min(small ? 28 : 55, Math.floor((w * h) / 22000))
      pts = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
      }))
    }

    const draw = (now = 0) => {
      raf = requestAnimationFrame(draw)
      if (now - last < 24) return // ~40fps is plenty for a background
      last = now
      ctx.clearRect(0, 0, w, h)

      ctx.fillStyle = `rgb(${rgb} / 0.7)`
      ctx.beginPath()
      for (const p of pts) {
        p.x += p.vx; p.y += p.vy
        if (p.x < 0 || p.x > w) p.vx *= -1
        if (p.y < 0 || p.y > h) p.vy *= -1
        const dx = p.x - mouse.x, dy = p.y - mouse.y
        const d2 = dx * dx + dy * dy
        if (d2 < PUSH2 && d2 > 0) { const d = Math.sqrt(d2); p.x += dx / d; p.y += dy / d }
        ctx.moveTo(p.x + 1.3, p.y)
        ctx.arc(p.x, p.y, 1.3, 0, Math.PI * 2)
      }
      ctx.fill()

      ctx.lineWidth = 1
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i]
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j]
          const dx = a.x - b.x, dy = a.y - b.y
          const d2 = dx * dx + dy * dy
          if (d2 < LINK2) {
            ctx.strokeStyle = `rgb(${linkRgb} / ${(0.22 * (1 - d2 / LINK2)).toFixed(3)})`
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke()
          }
        }
      }
    }

    const start = () => { cancelAnimationFrame(raf); if (reduce) { draw(); cancelAnimationFrame(raf) } else raf = requestAnimationFrame(draw) }
    const onVis = () => (document.hidden ? cancelAnimationFrame(raf) : start())
    const onMove = (e) => { mouse.x = e.clientX; mouse.y = e.clientY }
    const onLeave = () => { mouse.x = mouse.y = -9999 }
    let rt
    const onResize = () => { clearTimeout(rt); rt = setTimeout(init, 150) }

    init(); readColors(); start()
    window.addEventListener('themechange', readColors)
    window.addEventListener('resize', onResize)
    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('visibilitychange', onVis)
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(rt)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('themechange', readColors)
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])

  return <canvas ref={canvas} className="particles" aria-hidden="true" />
}
