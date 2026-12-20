import { useRef, useState, type ReactNode, type MouseEvent } from 'react'
import { cn } from '@/lib/utils'

export interface SpotlightCardProps {
  children: ReactNode
  className?: string
  spotlightColor?: string
  /** 显示四角建筑标尺十字准星 */
  showReticles?: boolean
  /** 顶部高光色条（传入 CSS 颜色值） */
  accentTop?: string
  /** 启用轻微鼠标倾斜感 */
  tilt?: boolean
}

export function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'var(--spotlight-color)',
  showReticles = true,
  accentTop,
  tilt = false,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState({ x: 0, y: 0, active: false })
  const [tiltStyle, setTiltStyle] = useState({ rx: 0, ry: 0 })

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    setPos({ x, y, active: true })

    if (tilt) {
      const cx = rect.width / 2
      const cy = rect.height / 2
      const rx = ((y - cy) / cy) * -3.5
      const ry = ((x - cx) / cx) * 3.5
      setTiltStyle({ rx, ry })
    }
  }

  const handleMouseLeave = () => {
    setPos((prev) => ({ ...prev, active: false }))
    if (tilt) {
      setTiltStyle({ rx: 0, ry: 0 })
    }
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform:
          tilt && pos.active
            ? `perspective(1000px) rotateX(${tiltStyle.rx}deg) rotateY(${tiltStyle.ry}deg) translateY(-2px)`
            : undefined,
      }}
      className={cn(
        'group/spot relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card-bg)] backdrop-blur-xl shadow-[var(--card-shadow)] transition-all duration-300 ease-out hover:border-[var(--card-hover-border)] hover:shadow-[var(--card-shadow-hover)]',
        className
      )}
    >
      {/* 顶部精致色线 */}
      {accentTop && (
        <div
          className="absolute inset-x-0 top-0 h-[2px] opacity-75 transition-opacity duration-300 group-hover/spot:opacity-100"
          style={{
            background: `linear-gradient(90deg, transparent 0%, ${accentTop} 40%, ${accentTop} 60%, transparent 100%)`,
          }}
        />
      )}

      {/* 鼠标跟随聚光灯高光层 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100"
        style={{
          background: `radial-gradient(420px circle at ${pos.x}px ${pos.y}px, ${spotlightColor}, transparent 65%)`,
        }}
      />

      {/* 细腻顶部高光内描边 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[var(--card-specular)] to-transparent opacity-80"
      />

      {/* 四角建筑标尺细纹 */}
      {showReticles && (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-2 left-2 h-2 w-2 border-l border-t border-[var(--accent-seal)]/0 transition-all duration-300 group-hover/spot:border-[var(--accent-seal)]/55"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-2 right-2 h-2 w-2 border-r border-t border-[var(--accent-seal)]/0 transition-all duration-300 group-hover/spot:border-[var(--accent-seal)]/55"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2 left-2 h-2 w-2 border-l border-b border-[var(--accent-seal)]/0 transition-all duration-300 group-hover/spot:border-[var(--accent-seal)]/55"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2 right-2 h-2 w-2 border-r border-b border-[var(--accent-seal)]/0 transition-all duration-300 group-hover/spot:border-[var(--accent-seal)]/55"
          />
        </>
      )}

      {/* 内容层 */}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  )
}
