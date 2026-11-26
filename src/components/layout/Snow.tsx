import { useEffect, useRef, useState } from 'react'
import { site } from '../../site.config'
import styles from './Snow.module.css'

/**
 * Christmas snowfall behind the page. A fixed canvas sits under all content (z-index −1), so
 * flakes show on the page background while cards and code blocks stay readable.
 * On by default (the owner asked for it, and their OS has reduced motion on); the ❄ button at
 * the top right turns it off and that choice is remembered per browser.
 */

const KEY = `${site.storagePrefix}:snow-on`

interface Flake {
  x: number
  y: number
  r: number
  speed: number
  drift: number
  phase: number
  alpha: number
}

function initialOn() {
  try {
    const v = localStorage.getItem(KEY)
    if (v !== null) return v === '1'
  } catch {
    /* storage blocked → fall through */
  }
  return true
}

export function Snow() {
  const [on, setOn] = useState(initialOn)
  const ref = useRef<HTMLCanvasElement>(null)

  const toggle = () =>
    setOn((v) => {
      try {
        localStorage.setItem(KEY, v ? '0' : '1')
      } catch {
        /* ignore */
      }
      return !v
    })

  useEffect(() => {
    if (!on) return
    const canvas = ref.current
    const g = canvas?.getContext('2d')
    if (!canvas || !g) return

    let w = 0
    let h = 0
    let flakes: Flake[] = []
    const make = (anyY: boolean): Flake => {
      const r = 0.8 + Math.random() ** 2 * 2.6 // mostly small, a few big ones
      return {
        x: Math.random() * w,
        y: anyY ? Math.random() * h : -5,
        r,
        speed: 0.25 + r * 0.28 + Math.random() * 0.25, // big flakes fall faster (parallax)
        drift: 0.3 + Math.random() * 0.7,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.12 + Math.random() * 0.28, // faint: 0.12–0.40
      }
    }
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      g.setTransform(dpr, 0, 0, dpr, 0, 0)
      const want = Math.round(Math.min(70, (w * h) / 22000)) // ~14 on a phone, ~70 on desktop
      while (flakes.length < want) flakes.push(make(true))
      flakes.length = want
    }
    resize()
    window.addEventListener('resize', resize)

    let raf = 0
    let last = performance.now()
    const tick = (now: number) => {
      const dt = Math.min(3, (now - last) / 16.7) // frames at 60 fps, clamped after tab switches
      last = now
      g.clearRect(0, 0, w, h)
      g.fillStyle = '#ffffff'
      for (const f of flakes) {
        f.phase += 0.012 * dt
        f.y += f.speed * dt
        f.x += Math.sin(f.phase) * f.drift * 0.5 * dt
        if (f.y - f.r > h) Object.assign(f, make(false))
        if (f.x < -5) f.x = w + 5
        else if (f.x > w + 5) f.x = -5
        g.globalAlpha = f.alpha
        g.beginPath()
        g.arc(f.x, f.y, f.r, 0, Math.PI * 2)
        g.fill()
      }
      g.globalAlpha = 1
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    // stop drawing while the tab is hidden
    const onVis = () => {
      cancelAnimationFrame(raf)
      if (!document.hidden) {
        last = performance.now()
        raf = requestAnimationFrame(tick)
      }
    }
    document.addEventListener('visibilitychange', onVis)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVis)
      flakes = []
    }
  }, [on])

  return (
    <>
      {on && <canvas ref={ref} className={styles.canvas} aria-hidden />}
      <button
        className={`${styles.toggle} ${on ? styles.active : ''}`}
        onClick={toggle}
        aria-pressed={on}
        aria-label={on ? 'ปิดหิมะ' : 'เปิดหิมะ'}
        title={on ? 'ปิดหิมะ' : 'เปิดหิมะ'}
      >
        ❄
      </button>
    </>
  )
}
