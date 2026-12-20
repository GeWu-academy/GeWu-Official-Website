import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export interface BadgeProps {
  children: ReactNode
  variant?: 'default' | 'cinnabar' | 'jade' | 'amber' | 'outline'
  size?: 'sm' | 'md'
  className?: string
  pulse?: boolean
}

const variantStyles: Record<NonNullable<BadgeProps['variant']>, string> = {
  default: 'text-[var(--ink-muted)] border-[var(--line)]',
  cinnabar: 'text-[var(--accent-seal)] border-[var(--accent-seal)]/45',
  jade: 'text-[var(--ink)] border-[var(--line-strong)]/40',
  amber: 'text-[var(--accent-seal)] border-[var(--accent-seal)]/40',
  outline: 'text-[var(--ink-muted)] border-[var(--line)]',
}

const sizeStyles: Record<NonNullable<BadgeProps['size']>, string> = {
  sm: 'px-2 py-0.5 text-[10px]',
  md: 'px-2.5 py-1 text-[11px]',
}

/**
 * 建筑制图风格平直标签（0px 直角 · 1px 细线框 · 无呼吸灯气泡）
 */
export function Badge({
  children,
  variant = 'default',
  size = 'sm',
  className = '',
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-none border bg-transparent font-mono uppercase tracking-[0.14em] select-none whitespace-nowrap',
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
    >
      {children}
    </span>
  )
}
