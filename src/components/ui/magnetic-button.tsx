import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/utils'

export interface MagneticButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  variant?: 'primary' | 'seal' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  strength?: number
  shimmer?: boolean
}

const variantClasses: Record<NonNullable<MagneticButtonProps['variant']>, string> = {
  primary:
    'bg-[var(--ink)] text-[var(--bg)] border border-[var(--ink)] hover:bg-transparent hover:text-[var(--ink)]',
  seal:
    'bg-[var(--accent-seal)] text-white border border-[var(--accent-seal)] hover:bg-[var(--ink)] hover:border-[var(--ink)]',
  secondary:
    'btn-wipe bg-transparent text-[var(--ink)] border border-[var(--line-strong)]',
  ghost:
    'bg-transparent text-[var(--ink-muted)] hover:text-[var(--ink)] border border-transparent',
}

const sizeClasses: Record<NonNullable<MagneticButtonProps['size']>, string> = {
  sm: 'px-3 py-1.5 text-[11px] gap-1.5',
  md: 'px-4 py-2 text-xs tracking-[0.06em] gap-1.5',
  lg: 'px-5 py-2.5 text-xs sm:text-[13px] tracking-[0.06em] gap-2',
}

/**
 * 锐利直角线条按钮（0px 圆角 · 擦除式填充动效）
 */
export function MagneticButton({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}: MagneticButtonProps) {
  return (
    <button
      className={cn(
        'group/btn relative inline-flex items-center justify-center rounded-none font-serif font-medium transition-colors duration-300 cursor-pointer select-none whitespace-nowrap',
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...props}
    >
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
      </span>
    </button>
  )
}
