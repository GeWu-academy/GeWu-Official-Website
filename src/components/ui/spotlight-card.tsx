import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export interface SpotlightCardProps {
  children: ReactNode
  className?: string
  spotlightColor?: string
  showReticles?: boolean
  accentTop?: string
  tilt?: boolean
}

/**
 * 极简平面线条容器（无圆角、无阴影、无模糊）
 * 保留组件名与接口以兼容既有导出
 */
export function SpotlightCard({
  children,
  className = '',
}: SpotlightCardProps) {
  return (
    <div
      className={cn(
        'relative rounded-none border border-[var(--line)] bg-transparent transition-colors duration-300 hover:bg-[var(--surface-subtle)]',
        className
      )}
    >
      {children}
    </div>
  )
}
