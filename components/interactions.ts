export function interactions() {
  if (!matchMedia('(hover:hover) and (pointer:fine)').matches) return () => {}
  const root = document.documentElement
  const world = document.querySelector<HTMLElement>('.world')!
  const pointer = document.querySelector<HTMLElement>('.pointer')!
  const trail = Array.from(document.querySelectorAll<HTMLElement>('.trail i')).map((el) => ({
    el,
    x: 0,
    y: 0,
  }))
  const listeners = new AbortController()
  const options = { signal: listeners.signal, passive: true }
  let x = innerWidth / 2,
    y = innerHeight / 2,
    dx = 0,
    dy = 0,
    frame = 0,
    hovered: HTMLElement | null = null
  let awake = false
  function tick() {
    const tx = x / innerWidth - 0.5,
      ty = y / innerHeight - 0.5
    dx += (tx - dx) * 0.065
    dy += (ty - dy) * 0.065
    world.style.setProperty('--mx', String(dx))
    world.style.setProperty('--my', String(dy))
    let px = x,
      py = y
    trail.forEach((p, i) => {
      p.x += (px - p.x) * 0.47
      p.y += (py - p.y) * 0.47
      p.el.style.transform = 'translate3d(' + p.x + 'px,' + p.y + 'px,0) scale(' + (1 - i * 0.11) + ')'
      px = p.x
      py = p.y
    })
    frame =
      Math.abs(dx - tx) + Math.abs(dy - ty) > 0.0005 || Math.abs(px - x) + Math.abs(py - y) > 0.2
        ? requestAnimationFrame(tick)
        : 0
  }
  function reset() {
    if (!hovered) return
    hovered.style.removeProperty('transform')
    hovered.style.removeProperty('--x')
    hovered.style.removeProperty('--y')
    hovered = null
  }
  function hide() {
    root.classList.remove('ink')
    awake = false
    reset()
  }
  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType === 'touch' || (e.target as Element).closest('dialog,input,textarea')) {
        hide()
        return
      }
      x = e.clientX
      y = e.clientY
      if (!awake) {
        root.classList.add('ink')
        awake = true
        trail.forEach((p) => {
          p.x = x
          p.y = y
        })
      }
      pointer.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)'
      const el = (e.target as Element).closest<HTMLElement>('a,button')
      pointer.classList.toggle('hovering', !!el)
      if (hovered !== el) {
        reset()
        hovered = el
      }
      if (el) {
        const b = el.getBoundingClientRect()
        const u = (x - b.left) / b.width - 0.5,
          v = (y - b.top) / b.height - 0.5
        if (el.classList.contains('magnet'))
          el.style.transform = 'translate(' + u * 8 + 'px,' + v * 7 + 'px)'
        if (el.classList.contains('tilt')) {
          el.style.transform =
            'perspective(1000px) rotateY(' + u * 8 + 'deg) rotateX(' + -v * 8 + 'deg) translateY(-4px)'
          el.style.setProperty('--x', 100 * (u + 0.5) + '%')
          el.style.setProperty('--y', 100 * (v + 0.5) + '%')
        }
      }
      if (!frame) frame = requestAnimationFrame(tick)
    },
    options,
  )
  document.documentElement.addEventListener('pointerleave', hide, options)
  window.addEventListener('blur', hide, options)
  window.addEventListener('scroll', reset, options)
  window.addEventListener(
    'pointerdown',
    (e) => {
      if (!awake || e.pointerType !== 'mouse') return
      const wave = document.createElement('span')
      wave.className = 'ripple'
      wave.style.left = e.clientX + 'px'
      wave.style.top = e.clientY + 'px'
      document.body.append(wave)
      wave.addEventListener('animationend', () => wave.remove(), { once: true })
      setTimeout(() => wave.remove(), 850)
    },
    options,
  )
  return () => {
    listeners.abort()
    hide()
    cancelAnimationFrame(frame)
    world.removeAttribute('style')
  }
}
