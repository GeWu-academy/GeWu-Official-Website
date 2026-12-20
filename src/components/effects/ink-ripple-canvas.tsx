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
}

/**
 * 克制的 1px 单色几何涟漪层（仅在点击时轻盈扩散，无多余粒子噪点）
 */
export function InkRippleCanvas({
  className = '',
  opacity = 0.25,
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

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    resize()
    window.addEventListener('resize', resize)

    const handleClick = (e: MouseEvent) => {
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 4,
        maxRadius: 68,
        alpha: 0.45,
      })
    }

    window.addEventListener('click', handleClick, { passive: true })

    const render = () => {
      animationId = requestAnimationFrame(render)
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      const strokeBase = themeRef.current === 'dark' ? '245, 245, 243' : '14, 14, 14'

      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i]
        r.radius += (r.maxRadius - r.radius) * 0.08
        r.alpha -= 0.012

        if (r.alpha <= 0.01) {
          ripples.splice(i, 1)
          continue
        }

        ctx.strokeStyle = `rgba(${strokeBase}, ${r.alpha})`
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2)
        ctx.stroke()
      }
    }

    animationId = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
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
