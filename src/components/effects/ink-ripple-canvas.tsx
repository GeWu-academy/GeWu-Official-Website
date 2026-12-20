import { useEffect, useRef } from 'react'
import { useTheme } from '@/context/theme-context'

interface InkRippleCanvasProps {
  className?: string
  opacity?: number
}

interface Ripple {
  x: number
  y: number
  radius: number
  maxRadius: number
  alpha: number
  decay: number
  color: string
  ring: boolean
}

interface Spark {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  alpha: number
  decay: number
  color: string
}

export function InkRippleCanvas({
  className = '',
  opacity = 0.34,
}: InkRippleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { theme } = useTheme()
  const themeRef = useRef(theme)

  useEffect(() => {
    themeRef.current = theme
  }, [theme])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationId: number
    const ripples: Ripple[] = []
    const sparks: Spark[] = []
    let lastMoveTime = 0

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    resize()
    window.addEventListener('resize', resize)

    const getPalette = () => {
      const cur = themeRef.current
      if (cur === 'dark') {
        return [
          'rgba(240, 82, 67, ',   // 炽朱砂
          'rgba(245, 166, 35, ',  // 琥珀金
          'rgba(40, 201, 172, ',  // 翠玉青
          'rgba(244, 241, 234, ', // 温白星芒
        ]
      }
      if (cur === 'cream') {
        return [
          'rgba(185, 44, 32, ',   // 朱砂印泥
          'rgba(178, 106, 18, ',  // 泥金琥珀
          'rgba(19, 97, 90, ',    // 松花靛青
          'rgba(42, 34, 26, ',    // 松烟墨
        ]
      }
      return [
        'rgba(200, 50, 38, ',   // 朱砂红
        'rgba(196, 118, 22, ',  // 琥珀金
        'rgba(14, 112, 104, ',  // 靛青玉
      ]
    }

    const spawnAmbientSpark = () => {
      if (sparks.length > 36) return
      const colors = getPalette()
      sparks.push({
        x: Math.random() * canvas.width,
        y: canvas.height + 10,
        vx: (Math.random() - 0.5) * 0.35,
        vy: -(0.35 + Math.random() * 0.65),
        size: 1.1 + Math.random() * 1.9,
        alpha: 0.18 + Math.random() * 0.35,
        decay: 0.0008 + Math.random() * 0.0012,
        color: colors[Math.floor(Math.random() * colors.length)],
      })
    }

    const addRipple = (x: number, y: number, isMajor = false) => {
      const colors = getPalette()
      const color = colors[Math.floor(Math.random() * colors.length)]
      ripples.push({
        x: x + (Math.random() - 0.5) * 10,
        y: y + (Math.random() - 0.5) * 10,
        radius: isMajor ? 8 : 3,
        maxRadius: isMajor ? 72 + Math.random() * 44 : 30 + Math.random() * 20,
        alpha: isMajor ? 0.55 : 0.28,
        decay: isMajor ? 0.008 : 0.007,
        color,
        ring: isMajor,
      })
    }

    const addBurst = (x: number, y: number) => {
      const colors = getPalette()
      for (let i = 0; i < 12; i++) {
        const angle = (Math.PI * 2 * i) / 12 + (Math.random() - 0.5) * 0.35
        const speed = 1.2 + Math.random() * 2.4
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 1.6 + Math.random() * 2.1,
          alpha: 0.72,
          decay: 0.018 + Math.random() * 0.012,
          color: colors[Math.floor(Math.random() * colors.length)],
        })
      }
    }

    const handleMouseMove = (e: MouseEvent) => {
      const now = performance.now()
      if (now - lastMoveTime > 55) {
        addRipple(e.clientX, e.clientY, false)
        lastMoveTime = now
      }
    }

    const handleClick = (e: MouseEvent) => {
      addRipple(e.clientX, e.clientY, true)
      addBurst(e.clientX, e.clientY)
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    window.addEventListener('click', handleClick, { passive: true })

    // 初始化少量缓缓升起的活力星点
    for (let i = 0; i < 14; i++) {
      const colors = getPalette()
      sparks.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: -(0.3 + Math.random() * 0.55),
        size: 1.1 + Math.random() * 1.8,
        alpha: 0.16 + Math.random() * 0.28,
        decay: 0.0007 + Math.random() * 0.001,
        color: colors[Math.floor(Math.random() * colors.length)],
      })
    }

    let frame = 0
    const render = () => {
      animationId = requestAnimationFrame(render)
      frame += 1

      if (frame % 26 === 0) {
        spawnAmbientSpark()
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // 渲染水墨微澜与点击涟漪环
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i]
        r.radius += (r.maxRadius - r.radius) * 0.065
        r.alpha -= r.decay

        if (r.alpha <= 0.01) {
          ripples.splice(i, 1)
          continue
        }

        if (r.ring) {
          ctx.strokeStyle = `${r.color}${r.alpha})`
          ctx.lineWidth = 1.4
          ctx.beginPath()
          ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2)
          ctx.stroke()
        } else {
          const grad = ctx.createRadialGradient(r.x, r.y, r.radius * 0.1, r.x, r.y, r.radius)
          grad.addColorStop(0, `${r.color}${r.alpha * 0.85})`)
          grad.addColorStop(0.55, `${r.color}${r.alpha * 0.35})`)
          grad.addColorStop(1, `${r.color}0)`)
          ctx.fillStyle = grad
          ctx.beginPath()
          ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      // 渲染升腾的活力星芒粒子与点击迸发火星
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i]
        s.x += s.vx
        s.y += s.vy
        s.alpha -= s.decay

        if (s.alpha <= 0.01 || s.y < -20) {
          sparks.splice(i, 1)
          continue
        }

        ctx.fillStyle = `${s.color}${s.alpha})`
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    animationId = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('click', handleClick)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-0 ${className}`}
      style={{ opacity }}
    />
  )
}
