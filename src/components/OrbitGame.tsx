'use client'

import { useEffect, useRef } from 'react'

/*
 * A small playable version of OOrbit for the home page.
 * The ship circles a planet; a tap (or Space/Enter) lets it go along the
 * tangent. Entering the next planet's gravity ring captures it. Leaving the
 * screen ends the run. Before anyone touches it, it plays itself.
 * Planet and ship images are cut from the real game.
 */

const PLANET_SRC = ['earth', 'ice', 'swirl', 'purple', 'blue'].map((n) => `/oorbit/planet-${n}.webp`)
const SHIP_SRC = '/oorbit/ship-shuttle.webp'
const SHIP_RATIO = 188 / 240

type Planet = {
  x: number
  y: number
  r: number // planet radius
  orbit: number // radius the ship circles at
  g: number // gravity ring radius (capture distance)
  img: number
}

type Pickup = { x: number; y: number; taken: boolean }

type Mode = 'orbit' | 'fly' | 'lost'

const rand = (a: number, b: number) => a + Math.random() * (b - a)

export default function OrbitGame({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // ----- images -----
    const planetImgs = PLANET_SRC.map((src) => {
      const im = new Image()
      im.src = src
      return im
    })
    const shipImg = new Image()
    shipImg.src = SHIP_SRC

    // ----- world state -----
    let W = 0
    let H = 0
    let s = 1 // scale: 1 at 360 css px wide
    let dpr = 1
    let planets: Planet[] = []
    let pickups: Pickup[] = []
    let backdrop: { x: number; y: number; r: number; a: number }[] = []
    let cur = 0
    let mode: Mode = 'orbit'
    let theta = 0
    let dir = 1
    let rr = 0
    let px = 0
    let py = 0
    let vx = 0
    let vy = 0
    let camY = 0
    let score = 0
    let stars = 0
    let best = 0
    let sinceCapture = 0
    let lostT = 0
    let jumps = 0
    let autoplay = !reduceMotion
    let userStarted = false
    let running = false
    let visible = true
    let raf = 0
    let last = 0

    const OMEGA = 2.5 // rad/s while orbiting
    const speed = () => 330 * s // px/s while flying

    function makePlanet(x: number, y: number): Planet {
      const r = rand(30, 44) * s
      return { x, y, r, orbit: r + 20 * s, g: r + 58 * s, img: Math.floor(Math.random() * PLANET_SRC.length) }
    }

    function addPlanet() {
      const prev = planets[planets.length - 1]
      for (let i = 0; i < 30; i++) {
        const p = makePlanet(0, 0)
        p.y = prev.y - rand(185, 240) * s
        const margin = p.r + 14 * s
        p.x = rand(margin, W - margin)
        const dx = p.x - prev.x
        const dy = p.y - prev.y
        const d = Math.hypot(dx, dy)
        if (Math.abs(dx) < 40 * s && i < 25) continue // avoid straight-up columns
        if (d < prev.g + p.g - 6 * s && i < 25) continue // rings shouldn't overlap much
        planets.push(p)
        // a star to pick up somewhere between the two planets
        const t = rand(0.42, 0.58)
        const nx = -dy / d
        const ny = dx / d
        const off = rand(-26, 26) * s
        pickups.push({ x: prev.x + dx * t + nx * off, y: prev.y + dy * t + ny * off, taken: false })
        return
      }
    }

    function resetRun() {
      planets = [makePlanet(W * 0.5, H * 0.7)]
      pickups = []
      for (let i = 0; i < 6; i++) addPlanet()
      cur = 0
      mode = 'orbit'
      theta = Math.PI * 0.85
      dir = Math.random() < 0.5 ? 1 : -1
      rr = planets[0].orbit
      camY = 0
      score = 0
      stars = 0
      sinceCapture = 0
      jumps = 0
      placeShipOnOrbit()
    }

    function placeShipOnOrbit() {
      const p = planets[cur]
      px = p.x + Math.cos(theta) * rr
      py = p.y + Math.sin(theta) * rr
      vx = dir * OMEGA * rr * -Math.sin(theta)
      vy = dir * OMEGA * rr * Math.cos(theta)
    }

    function makeBackdrop() {
      backdrop = []
      const n = Math.round((W * H) / 2600)
      for (let i = 0; i < n; i++) {
        backdrop.push({ x: Math.random() * W, y: Math.random() * H, r: rand(0.5, 1.25) * s, a: rand(0.2, 0.75) })
      }
    }

    function resize() {
      const rect = canvas!.getBoundingClientRect()
      const newW = Math.max(1, Math.round(rect.width))
      const newH = Math.max(1, Math.round(rect.height))
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas!.width = Math.round(newW * dpr)
      canvas!.height = Math.round(newH * dpr)
      const changed = newW !== W || newH !== H
      W = newW
      H = newH
      s = Math.min(W / 360, H / 560)
      if (changed) {
        makeBackdrop()
        resetRun()
      }
      draw()
    }

    function jump() {
      if (mode !== 'orbit') return
      mode = 'fly'
      const v = speed()
      const len = Math.hypot(vx, vy) || 1
      vx = (vx / len) * v
      vy = (vy / len) * v
      jumps++
    }

    function wouldReachNext(): boolean {
      const next = planets[cur + 1]
      if (!next) return false
      const len = Math.hypot(vx, vy) || 1
      const ux = vx / len
      const uy = vy / len
      const cx = next.x - px
      const cy = next.y - py
      const t = cx * ux + cy * uy
      if (t <= 0) return false
      const ex = cx - ux * t
      const ey = cy - uy * t
      return Math.hypot(ex, ey) < next.orbit * 0.55
    }

    function update(dt: number) {
      if (mode === 'orbit') {
        sinceCapture += dt
        const p = planets[cur]
        rr += (p.orbit - rr) * Math.min(1, dt * 6)
        theta += dir * (OMEGA * p.orbit) / Math.max(rr, 1) * dt
        placeShipOnOrbit()
        if (autoplay && sinceCapture > 0.5 && wouldReachNext()) jump()
      } else if (mode === 'fly') {
        px += vx * dt
        py += vy * dt
        for (let i = cur + 1; i < Math.min(planets.length, cur + 3); i++) {
          const p = planets[i]
          const dx = px - p.x
          const dy = py - p.y
          const d = Math.hypot(dx, dy)
          if (d < p.g) {
            cur = i
            mode = 'orbit'
            theta = Math.atan2(dy, dx)
            rr = d
            dir = dx * vy - dy * vx > 0 ? 1 : -1
            sinceCapture = 0
            score++
            if (userStarted && score > best) best = score
            while (planets.length < cur + 6) addPlanet()
            break
          }
        }
        const sy = py - camY
        if (mode === 'fly' && (px < -30 * s || px > W + 30 * s || sy < -50 * s || sy > H + 30 * s)) {
          mode = 'lost'
          lostT = 0
        }
      } else if (mode === 'lost') {
        lostT += dt
        if (lostT > 1.1) resetRun()
      }

      // stars along the way
      for (const k of pickups) {
        if (!k.taken && Math.hypot(k.x - px, k.y - py) < 16 * s) {
          k.taken = true
          stars++
        }
      }

      // camera follows the current planet
      const target = planets[cur].y - H * 0.7
      camY += (target - camY) * Math.min(1, dt * 2.6)
    }

    function draw() {
      if (!ctx || W === 0) return
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.fillStyle = '#000'
      ctx.fillRect(0, 0, W, H)

      // backdrop stars, slow parallax
      for (const b of backdrop) {
        let y = (b.y - camY * 0.25) % H
        if (y < 0) y += H
        ctx.globalAlpha = b.a
        ctx.fillStyle = '#fff'
        ctx.beginPath()
        ctx.arc(b.x, y, b.r, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1

      // planets, gravity rings, current orbit
      for (let i = 0; i < planets.length; i++) {
        const p = planets[i]
        const y = p.y - camY
        if (y - p.g > H || y + p.g < 0) continue
        ctx.strokeStyle = 'rgba(255,255,255,0.10)'
        ctx.lineWidth = 1.2 * s
        ctx.setLineDash([])
        ctx.beginPath()
        ctx.arc(p.x, y, p.g, 0, Math.PI * 2)
        ctx.stroke()
        if (i === cur && mode === 'orbit') {
          ctx.strokeStyle = 'rgba(255,255,255,0.30)'
          ctx.setLineDash([5 * s, 6 * s])
          ctx.beginPath()
          ctx.arc(p.x, y, p.orbit, 0, Math.PI * 2)
          ctx.stroke()
          ctx.setLineDash([])
        }
        const im = planetImgs[p.img]
        if (im.complete && im.naturalWidth) {
          ctx.drawImage(im, p.x - p.r, y - p.r, p.r * 2, p.r * 2)
        } else {
          ctx.fillStyle = '#334'
          ctx.beginPath()
          ctx.arc(p.x, y, p.r, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      // pickups
      for (const k of pickups) {
        if (k.taken) continue
        const y = k.y - camY
        if (y < -10 || y > H + 10) continue
        ctx.fillStyle = 'rgba(255,193,7,0.25)'
        ctx.beginPath()
        ctx.arc(k.x, y, 7 * s, 0, Math.PI * 2)
        ctx.fill()
        ctx.fillStyle = '#FFD43B'
        ctx.beginPath()
        ctx.arc(k.x, y, 3.6 * s, 0, Math.PI * 2)
        ctx.fill()
      }

      // ship
      if (mode !== 'lost' || lostT < 0.25) {
        const h = 27 * s
        const w = h * SHIP_RATIO
        ctx.save()
        ctx.translate(px, py - camY)
        ctx.rotate(Math.atan2(vy, vx) + Math.PI / 2)
        if (mode === 'lost') ctx.globalAlpha = 1 - lostT / 0.25
        if (shipImg.complete && shipImg.naturalWidth) {
          ctx.drawImage(shipImg, -w / 2, -h / 2, w, h)
        } else {
          ctx.fillStyle = '#fff'
          ctx.fillRect(-w / 4, -h / 2, w / 2, h)
        }
        ctx.restore()
      }

      // HUD, like the game: planets and stars top left
      const fs = Math.round(13 * s)
      ctx.font = `500 ${fs}px ui-sans-serif, system-ui, -apple-system, sans-serif`
      ctx.textBaseline = 'alphabetic'
      ctx.textAlign = 'left'
      ctx.fillStyle = 'rgba(255,255,255,0.92)'
      ctx.fillText(`Planets: ${score}`, 16 * s, 30 * s)
      ctx.fillStyle = '#FFC107'
      ctx.fillText('★', 16 * s, 30 * s + fs * 1.45)
      ctx.fillStyle = 'rgba(255,255,255,0.92)'
      ctx.fillText(String(stars), 16 * s + fs * 1.25, 30 * s + fs * 1.45)
      if (best > 0) {
        ctx.textAlign = 'right'
        ctx.fillStyle = 'rgba(255,255,255,0.45)'
        ctx.fillText(`Best: ${best}`, W - 16 * s, 30 * s)
      }

      // messages
      let msg = ''
      if (mode === 'lost') msg = 'Lost in space'
      else if (!userStarted) msg = 'Tap to play'
      else if (jumps === 0) msg = 'Tap to jump'
      if (msg) {
        ctx.textAlign = 'center'
        ctx.font = `600 ${Math.round(15 * s)}px ui-sans-serif, system-ui, -apple-system, sans-serif`
        const tw = ctx.measureText(msg).width
        const ph = 34 * s
        const pw = tw + 32 * s
        const bx = W / 2 - pw / 2
        const by = H - 24 * s - ph
        ctx.fillStyle = mode === 'lost' ? 'rgba(0,0,0,0.75)' : '#D0BCFF'
        ctx.beginPath()
        if (ctx.roundRect) ctx.roundRect(bx, by, pw, ph, ph / 2)
        else ctx.rect(bx, by, pw, ph)
        ctx.fill()
        ctx.fillStyle = mode === 'lost' ? 'rgba(255,255,255,0.92)' : '#21183F'
        ctx.textBaseline = 'middle'
        ctx.fillText(msg, W / 2, by + ph / 2 + 1)
        ctx.textBaseline = 'alphabetic'
      }
    }

    function frame(t: number) {
      raf = 0
      if (!running) return
      const dt = Math.min(0.033, last ? (t - last) / 1000 : 0)
      last = t
      const frozen = reduceMotion && !userStarted
      if (!frozen) update(dt)
      draw()
      if (!frozen) raf = requestAnimationFrame(frame)
    }

    function start() {
      if (running || !visible || document.hidden) return
      running = true
      last = 0
      raf = requestAnimationFrame(frame)
    }
    function stop() {
      running = false
      if (raf) cancelAnimationFrame(raf)
      raf = 0
    }

    function onPress() {
      if (!userStarted) {
        userStarted = true
        autoplay = false
        resetRun()
        stop()
        start()
        return
      }
      if (mode === 'orbit') jump()
    }

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return
      onPress()
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault()
        onPress()
      }
    }
    const onVisibility = () => (document.hidden ? stop() : start())

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        if (visible) start()
        else stop()
      },
      { threshold: 0.05 },
    )
    const ro = new ResizeObserver(() => resize())

    canvas.addEventListener('pointerdown', onPointerDown)
    canvas.addEventListener('keydown', onKey)
    document.addEventListener('visibilitychange', onVisibility)
    Promise.all(
      [...planetImgs, shipImg].map((im) => (im.decode ? im.decode().catch(() => undefined) : undefined)),
    ).then(() => draw())
    ro.observe(canvas)
    io.observe(canvas)
    resize()
    start()

    return () => {
      stop()
      io.disconnect()
      ro.disconnect()
      canvas.removeEventListener('pointerdown', onPointerDown)
      canvas.removeEventListener('keydown', onKey)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      tabIndex={0}
      role="button"
      aria-label="A playable mini version of OOrbit. Press Space or tap to start, then to jump to the next planet."
      className={`block h-full w-full cursor-pointer touch-manipulation select-none ${className}`}
    />
  )
}
