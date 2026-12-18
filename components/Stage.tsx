'use client'
import { lazy, Suspense, useState, useEffect, useRef, type MouseEvent } from 'react'
import { ArrowUpRight, Menu, Pause, Play, X } from 'lucide-react'

import { chapters } from '../app/content'
import { AudioControl } from './AudioControl'
import { interactions } from './interactions'

const Weather = lazy(() => import('./Weather'))

function Scenery({ active }: { active: number }) {
  const [seen, show] = useState([0])
  useEffect(() => {
    const watch = new IntersectionObserver(
      (entries) => {
        for (const e of entries)
          if (e.isIntersecting) {
            const n = chapters.findIndex((c) => c.id === e.target.id)
            show((s) => (s.includes(n) ? s : [...s, n]))
            watch.unobserve(e.target)
          }
      },
      { rootMargin: '85% 0px' },
    )
    document.querySelectorAll('main section').forEach((el) => watch.observe(el))
    return () => watch.disconnect()
  }, [])
  return (
    <div aria-hidden className="world">
      {chapters.map(({ art, id }, i) => (
        <div
          key={id}
          className={
            'scene art-' + art + (active === i ? ' current' : Math.abs(i - active) > 1 ? ' distant' : '')
          }
        >
          <div className="panorama">
            {(i === 0 || active === i || seen.includes(i)) && (
              <>
                <img
                  fetchPriority={i === 0 ? 'high' : 'auto'}
                  src={'/art/' + art + '.webp'}
                  className="far"
                  alt=""
                />
                <img src={'/art/' + art + '.webp'} className="middle" alt="" />
                <div className="mist" />
                <img src={'/art/' + art + '.webp'} className="near" alt="" />
                {art === 7 && (
                  <div className="lanterns">
                    <i />
                    <i />
                    <i />
                  </div>
                )}
              </>
            )}
          </div>
          {i === 0 && <img fetchPriority="high" className="ronin" alt="" src="/art/ronin.webp" />}
          <div className="shade" />
        </div>
      ))}
    </div>
  )
}

export function Stage() {
  const [active, setActive] = useState(0)
  const [menu, toggleMenu] = useState(false)
  const [motion, setMotion] = useState(false)
  const [rich, setRich] = useState(false)
  const [ready, setReady] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const current = useRef(0)
  useEffect(() => {
    if (!menu) return
    const header = document.querySelector('header')!
    header.querySelector<HTMLElement>('nav a[aria-current]')?.focus({ preventScroll: true })
    const closeOnExit = (e: FocusEvent) => {
      if (!header.contains(e.target as Node)) toggleMenu(false)
    }
    const wide = matchMedia('(min-width:931px)')
    const close = () => toggleMenu(false)
    wide.addEventListener('change', close)
    document.addEventListener('focusin', closeOnExit)
    return () => {
      wide.removeEventListener('change', close)
      document.removeEventListener('focusin', closeOnExit)
    }
  }, [menu])
  useEffect(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)')
    const prefs = () => setMotion(!query.matches)
    prefs()
    const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } }
    const lightweight =
      !!nav.connection?.saveData ||
      (nav.deviceMemory ?? 8) <= 4 ||
      navigator.hardwareConcurrency <= 4 ||
      matchMedia('(pointer:coarse)').matches
    if (!lightweight && 'WebGL2RenderingContext' in window) {
      const gl = document.createElement('canvas').getContext('webgl2')
      if (gl) {
        setRich(true)
        gl.getExtension('WEBGL_lose_context')?.loseContext()
      }
    }
    setReady(true)
    query.addEventListener('change', prefs)
    return () => query.removeEventListener('change', prefs)
  }, [])
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('main section'))
    function track() {
      const mid = innerHeight * 0.51
      const n = sections.findIndex((s) => s.getBoundingClientRect().bottom > mid)
      if (n >= 0 && current.current !== n) {
        current.current = n
        setActive(n)
      }
    }
    function esc(e: KeyboardEvent) {
      if (e.key === 'Escape' && menu) {
        toggleMenu(false)
        menuButton.current?.focus()
      }
    }
    track()
    window.addEventListener('scroll', track, { passive: true })
    window.addEventListener('resize', track)
    window.addEventListener('keydown', esc)
    return () => {
      window.removeEventListener('scroll', track)
      window.removeEventListener('resize', track)
      window.removeEventListener('keydown', esc)
    }
  }, [menu])
  useEffect(() => {
    if (!motion) return
    let disposed = false
    let cleanup = () => {}
    const remove = interactions()
    Promise.all([import('lenis'), import('gsap'), import('gsap/ScrollTrigger')])
      .then(([{ default: Lenis }, { gsap }, { ScrollTrigger }]) => {
        if (disposed) return
        gsap.registerPlugin(ScrollTrigger)
        const lenis = new Lenis({
          lerp: 0.105,
          autoRaf: true,
          smoothWheel: true,
          allowNestedScroll: true,
        })
        lenis.on('scroll', ScrollTrigger.update)
        // Intercept fragment links once so the browser and Lenis never compete.
        function jump(e: globalThis.MouseEvent) {
          if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey)
            return
          const a = (e.target as Element)?.closest<HTMLAnchorElement>('a[href^="#"]')
          if (!a?.hash) return
          const target = document.getElementById(a.hash.slice(1))
          if (!target) return
          e.preventDefault()
          if (location.hash !== a.hash) history.pushState(null, '', a.hash)
          const focus = () => target.focus({ preventScroll: true })
          if (Math.abs(target.getBoundingClientRect().top) < 1) {
            focus()
            return
          }
          lenis.scrollTo(target, {
            duration: 1.05,
            lerp: 0,
            easing: (t) => 1 - Math.pow(1 - t, 4),
            onComplete: focus,
          })
        }
        document.addEventListener('click', jump)
        const ctx = gsap.context(() => {
          const scenes = gsap.utils.toArray<HTMLElement>('.scene')
          const sections = gsap.utils.toArray<HTMLElement>('main section')
          gsap.fromTo(
            '.timeline li',
            { x: -16, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              stagger: 0.55,
              ease: 'power2.out',
              scrollTrigger: { trigger: '.timeline', start: 'top 93%', end: 'top 55%', scrub: true },
            },
          )
          sections.forEach((section, i) => {
            if (i === 0) return
            // Only adjacent landscapes are composited during each crossing.
            const scrub = { trigger: section, start: 'top 95%', end: 'top 10%', scrub: true }
            gsap.fromTo(
              scenes[i],
              { autoAlpha: 0 },
              { autoAlpha: 1, ease: 'sine.inOut', scrollTrigger: scrub },
            )
            gsap.fromTo(
              scenes[i - 1].querySelector('.panorama')!,
              { yPercent: 0 },
              { yPercent: -2, ease: 'none', scrollTrigger: scrub },
            )
            gsap.fromTo(
              section.querySelector('.frame'),
              { opacity: 0, y: 32 },
              {
                y: 0,
                opacity: 1,
                ease: 'power1.out',
                scrollTrigger: { trigger: section, start: 'top 97%', end: 'top 63%', scrub: true },
              },
            )
          })
        })
        const refresh = new ResizeObserver(() => ScrollTrigger.refresh())
        refresh.observe(document.querySelector('main')!)
        document.documentElement.classList.add('enhanced')
        ScrollTrigger.refresh()
        cleanup = () => {
          document.removeEventListener('click', jump)
          refresh.disconnect()
          ctx.revert()
          lenis.destroy()
          document.documentElement.classList.remove('enhanced')
        }
      })
      .catch(() => {
        /* Native scrolling remains available. */
      })
    return () => {
      disposed = true
      cleanup()
      remove()
    }
  }, [motion])
  function navClose(e: MouseEvent<HTMLElement>) {
    if ((e.target as Element).closest('a')) toggleMenu(false)
  }
  const play = motion && ready
  return (
    <div className={'stage' + (play ? ' playing' : '') + (active ? ' scrolled' : '')}>
      <Scenery active={active} />
      {play &&
        (rich ? (
          <Suspense fallback={null}>
            <Weather fallback={() => setRich(false)} />
          </Suspense>
        ) : (
          <div className="light-snow" aria-hidden />
        ))}
      <header onClick={navClose} className={menu ? 'expanded' : ''}>
        <a href="#home" aria-label="PSB – Pratham Singh Bisht, home" className="brand">
          <img src="/crest.svg" alt="" width="50" height="50" />
          PSB
        </a>
        <nav id="navigation" aria-label="Main" className={menu ? 'open' : ''}>
          {chapters.map(({ name, id }, i) => (
            <a key={id} aria-current={active === i ? 'location' : undefined} href={'#' + id}>
              {name}
            </a>
          ))}
        </nav>
        <a href="#contact" className="contact-link magnet">
          Contact <ArrowUpRight size={17} />
        </a>
        <button
          className="menu"
          aria-label={menu ? 'Close menu' : 'Open menu'}
          aria-controls="navigation"
          aria-expanded={menu}
          ref={menuButton}
          onClick={() => toggleMenu(!menu)}
        >
          {menu ? <X /> : <Menu />}
        </button>
      </header>
      {menu && (
        <button className="dismiss" aria-label="Dismiss menu" onClick={() => toggleMenu(false)} />
      )}
      <nav className="markers" aria-label="Chapters">
        {chapters.map(({ name, id }, i) => (
          <a
            key={id}
            aria-current={active === i ? 'location' : undefined}
            href={'#' + id}
            aria-label={name}
          >
            <span>
              0{i + 1} &nbsp; {name}
            </span>
            <i />
          </a>
        ))}
      </nav>
      <div className="controls">
        <AudioControl />
        <button
          className="pause"
          onClick={() => setMotion(!motion)}
          title={play ? 'Pause motion' : 'Enable motion'}
          aria-label={play ? 'Pause motion' : 'Enable motion'}
        >
          {play ? <Pause size={15} /> : <Play size={15} />}
        </button>
      </div>
      <div className="pointer" aria-hidden>
        <i />
      </div>
      <div className="trail" aria-hidden>
        {Array.from({ length: 7 }, (_, i) => (
          <i key={i} />
        ))}
      </div>
    </div>
  )
}
