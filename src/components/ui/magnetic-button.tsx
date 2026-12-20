import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { useMagnetic } from '@/animation'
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
    'bg-[var(--primary)] text-[var(--primary-foreground)] shadow-[var(--btn-primary-shadow)] hover:shadow-[var(--btn-primary-shadow-hover)] border border-transparent',
  seal:
    'bg-[var(--accent-seal)] text-white shadow-[0_6px_22px_-6px_var(--accent-seal-glow)] hover:brightness-110 border border-white/15',
  secondary:
    'bg-[var(--card-elevated)] text-[var(--text-heading)] border border-[var(--border-strong)] hover:bg-[var(--theme-hover-bg)] hover:border-[var(--accent-seal)]/40 shadow-xs',
  ghost:
    'bg-transparent text-[var(--text-muted)] hover:text-[var(--text-heading)] hover:bg-[var(--theme-tab-bg)] border border-transparent',
}

const sizeClasses: Record<NonNullable<MagneticButtonProps['size']>, string> = {
  sm: 'px-3.5 py-2 text-xs rounded-xl gap-1.5',
  md: 'px-5 py-2.5 text-sm rounded-xl gap-2',
  lg: 'px-6 py-3.5 text-sm rounded-2xl gap-2.5',
}

export function MagneticButton({
  children,
  variant = 'primary',
  size = 'md',
  strength = 0.22,
  shimmer = false,
  className = '',
  ...props
}: MagneticButtonProps) {
  const ref = useMagnetic<HTMLButtonElement>({ strength })

  return (
    <button
      ref={ref}
      className={cn(
        'group/btn relative inline-flex items-center justify-center overflow-hidden font-serif font-medium tracking-wide transition-all duration-200 cursor-pointer active:scale-[0.97] select-none',
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {shimmer && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-out group-hover/btn:translate-x-full"
        />
      )}
      <span className="relative z-10 inline-flex items-center gap-inherit">
        {children}
      </span>
    </button>
  )
}
