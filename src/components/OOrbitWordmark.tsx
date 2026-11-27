'use client'

import { useEffect, useRef } from 'react'

/*
 * The OOrbit logo, rebuilt from the game's title screen: two planets inside a
 * figure-eight orbit (a Bernoulli lemniscate) with the ship travelling along it.
 * Coordinates are the pixels of the 1284 px wide screenshot, so everything
 * lines up with the "rbit" lettering cut from the same image.
 */

const CX = 481.5
const CY = 607.8
const A = 191 // half-width of the figure eight
const N = 360
const PERIOD = 5200 // ms for one full figure eight

const PTS: [number, number][] = []
for (let i = 0; i < N; i++) {
  const t = (2 * Math.PI * i) / N
  const d = 1 + Math.sin(t) ** 2
  PTS.push([CX + (A * Math.cos(t)) / d, CY + (A * Math.sin(t) * Math.cos(t)) / d])
}

const CUM: number[] = [0]
for (let i = 1; i <= N; i++) {
  const [x0, y0] = PTS[i - 1]
  const [x1, y1] = PTS[i % N]
  CUM.push(CUM[i - 1] + Math.hypot(x1 - x0, y1 - y0))
}
const TOTAL = CUM[N]

const PATH = `M${PTS.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join('L')}Z`

// Where the ship sits in the game's screenshot: just past the crossing.
const START = CUM[Math.round(((Math.PI / 2 + 0.157) / (2 * Math.PI)) * N)] / TOTAL

function pointAt(frac: number): [number, number] {
  const target = (((frac % 1) + 1) % 1) * TOTAL
  let lo = 0
  let hi = N
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1
    if (CUM[mid] <= target) lo = mid
    else hi = mid
  }
  const seg = CUM[lo + 1] - CUM[lo] || 1
  const k = (target - CUM[lo]) / seg
  const [x0, y0] = PTS[lo]
  const [x1, y1] = PTS[(lo + 1) % N]
  return [x0 + (x1 - x0) * k, y0 + (y1 - y0) * k]
}

const [SX, SY] = pointAt(START)

export default function OOrbitWordmark({ className = '' }: { className?: string }) {
  const glowRef = useRef<SVGGElement>(null)
  const shipRef = useRef<SVGGElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const glow = glowRef.current
    const ship = shipRef.current
    const svg = svgRef.current
    if (!glow || !ship || !svg) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let raf = 0
    let visible = true
    let elapsed = 0
    let last = 0

    const tick = (now: number) => {
      if (last) elapsed += Math.min(now - last, 100)
      last = now
      const [x, y] = pointAt(START + elapsed / PERIOD)
      const tr = `translate(${x.toFixed(2)} ${y.toFixed(2)})`
      glow.setAttribute('transform', tr)
      ship.setAttribute('transform', tr)
      raf = requestAnimationFrame(tick)
    }
    const start = () => {
      if (!raf && visible && !document.hidden) {
        last = 0
        raf = requestAnimationFrame(tick)
      }
    }
    const stop = () => {
      cancelAnimationFrame(raf)
      raf = 0
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible) start()
      else stop()
    })
    const onVis = () => (document.hidden ? stop() : start())

    io.observe(svg)
    document.addEventListener('visibilitychange', onVis)
    start()
    return () => {
      stop()
      io.disconnect()
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])

  return (
    <svg
      ref={svgRef}
      viewBox="284 532 702 150"
      overflow="visible"
      role="img"
      aria-label="OOrbit"
      className={className}
    >
      <defs>
        <radialGradient id="oorbit-ship-glow">
          <stop offset="0" stopColor="rgb(120,200,205)" stopOpacity="0.32" />
          <stop offset="0.2" stopColor="rgb(120,200,205)" stopOpacity="0.22" />
          <stop offset="0.45" stopColor="rgb(120,200,205)" stopOpacity="0.12" />
          <stop offset="0.7" stopColor="rgb(120,200,205)" stopOpacity="0.04" />
          <stop offset="1" stopColor="rgb(120,200,205)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g ref={glowRef} transform={`translate(${SX.toFixed(2)} ${SY.toFixed(2)})`}>
        <circle r="120" fill="url(#oorbit-ship-glow)" />
      </g>
      <path d={PATH} fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="5" strokeLinejoin="round" />
      <circle cx="369.5" cy="607.8" r="48" fill="#F7FCFF" />
      <circle cx="593.5" cy="607.8" r="48" fill="#F7FCFF" />
      <g ref={shipRef} transform={`translate(${SX.toFixed(2)} ${SY.toFixed(2)})`}>
        <circle r="9" fill="#FFFFFF" />
      </g>
      <image href="/oorbit/wordmark-rbit.webp" x="700" y="530" width="295" height="138" />
    </svg>
  )
}
