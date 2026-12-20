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
  default:
    'bg-[var(--surface-chip)] text-[var(--text-body)] border-[var(--border)]',
  cinnabar:
    'bg-[var(--accent-seal-soft)] text-[var(--accent-seal)] border-[var(--accent-seal)]/25',
  jade:
    'bg-[var(--accent-jade-soft)] text-[var(--accent-jade)] border-[var(--accent-jade)]/25',
  amber:
    'bg-[var(--accent-amber-soft)] text-[var(--accent-amber)] border-[var(--accent-amber)]/30',
  outline:
    'bg-transparent text-[var(--text-muted)] border-[var(--border-strong)]',
}

const sizeStyles: Record<NonNullable<BadgeProps['size']>, string> = {
  sm: 'px-2.5 py-0.5 text-[11px]',
  md: 'px-3 py-1 text-xs',
}

export function Badge({
  children,
  variant = 'default',
  size = 'sm',
  className = '',
  pulse = false,
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border font-mono tracking-wide backdrop-blur-sm transition-colors select-none',
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
    >
      {pulse && (
        <span className="relative flex h-1.5 w-1.5 shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-current opacity-65" />
          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-current" />
        </span>
      )}
      {children}
    </span>
  )
}
