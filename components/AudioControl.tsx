'use client'
import { useEffect, useRef, useState } from 'react'

// Quiet filtered wind and pentatonic chimes generated locally after a gesture.
function createSound() {
  const ctx = new AudioContext()
  const master = ctx.createGain()
  master.gain.value = 0
  master.connect(ctx.destination)
  const noise = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate)
  const d = noise.getChannelData(0)
  for (let i = 0; i < d.length; i++) d[i] = 2 * Math.random() - 1
  const src = ctx.createBufferSource()
  src.buffer = noise
  src.loop = true
  const low = ctx.createBiquadFilter()
  low.frequency.value = 440
  const lfo = ctx.createOscillator(),
    modulation = ctx.createGain()
  lfo.frequency.value = 0.067
  modulation.gain.value = 220
  lfo.connect(modulation).connect(low.frequency)
  lfo.start()
  src.connect(low).connect(master)
  src.start()
  function ring() {
    const freq = [293.66, 349.23, 440, 523.25, 587.33, 698.46][Math.floor(Math.random() * 6)]
    const now = ctx.currentTime
    ;[1, 2.002, 3.01].forEach((h, i) => {
      const osc = ctx.createOscillator(),
        env = ctx.createGain()
      osc.frequency.value = freq * h
      env.gain.setValueAtTime(0.0001, now)
      env.gain.exponentialRampToValueAtTime(0.135 / (1 + i * 3), now + 0.065)
      env.gain.exponentialRampToValueAtTime(0.0001, now + 6 - i)
      osc.connect(env).connect(master)
      osc.start()
      osc.stop(now + 6.1)
    })
  }
  let timer = 0
  function play() {
    clearTimeout(timer)
    void ctx.resume()
    master.gain.setTargetAtTime(0.24, ctx.currentTime, 0.28)
    const tick = () => {
      ring()
      timer = window.setTimeout(tick, 2600 + Math.random() * 4300)
    }
    tick()
  }
  function pause() {
    clearTimeout(timer)
    master.gain.setTargetAtTime(0, ctx.currentTime, 0.07)
    timer = window.setTimeout(() => void ctx.suspend(), 500)
  }
  return {
    play,
    pause,
    destroy: () => {
      clearTimeout(timer)
      void ctx.close()
    },
  }
}
export function AudioControl() {
  const audio = useRef<ReturnType<typeof createSound> | null>(null)
  const [on, set] = useState(false)
  useEffect(() => () => audio.current?.destroy(), [])
  useEffect(() => {
    function visibility() {
      if (on) document.hidden ? audio.current?.pause() : audio.current?.play()
    }
    document.addEventListener('visibilitychange', visibility)
    return () => document.removeEventListener('visibilitychange', visibility)
  }, [on])
  return (
    <button
      className="sound"
      aria-label={on ? 'Sound on' : 'Sound off'}
      aria-pressed={on}
      onClick={() => {
        audio.current ??= createSound()
        if (on) audio.current.pause()
        else audio.current.play()
        set(!on)
      }}
    >
      <span className="wave" aria-hidden>
        {[6, 13, 20, 10, 16, 7].map((h, i) => (
          <i key={i} style={{ height: h, animationDelay: i * -0.19 + 's' }} />
        ))}
      </span>
      <span>Sound {on ? 'on' : 'off'}</span>
    </button>
  )
}
