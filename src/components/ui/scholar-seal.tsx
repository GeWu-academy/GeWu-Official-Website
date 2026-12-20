import { cn } from '@/lib/utils'

interface ScholarSealProps {
  text?: string
  subtext?: string
  size?: 'sm' | 'md' | 'lg'
  variant?: 'cinnabar' | 'ink' | 'outline'
  className?: string
}

/**
 * 极简平涂金石印章（0px 锐利直角 · 无阴影无渐变）
 */
export function ScholarSeal({
  text = '格物',
  subtext = '致知',
  size = 'md',
  variant = 'cinnabar',
  className = '',
}: ScholarSealProps) {
  const sizeClasses = {
    sm: 'w-6 h-6 text-[9px]',
    md: 'w-8 h-8 text-[11px]',
    lg: 'w-11 h-11 text-xs',
  }

  const variantClasses = {
    cinnabar: 'bg-[var(--accent-seal)] text-white',
    ink: 'bg-[var(--ink)] text-[var(--bg)]',
    outline: 'bg-transparent text-[var(--accent-seal)] border border-[var(--accent-seal)]',
  }

  return (
    <div
      className={cn(
        'inline-flex flex-col items-center justify-center font-serif select-none leading-none rounded-none relative shrink-0',
        sizeClasses[size],
        variantClasses[variant],
        className
      )}
      title={`${text}${subtext}`}
    >
      <span className="font-bold tracking-tight">{text}</span>
      {subtext && <span className="font-bold mt-px tracking-tight">{subtext}</span>}
    </div>
  )
}
