import { cn } from '@/lib/utils'

interface ScholarSealProps {
  text?: string
  subtext?: string
  size?: 'sm' | 'md' | 'lg'
  variant?: 'cinnabar' | 'ink' | 'outline'
  className?: string
}

export function ScholarSeal({
  text = '格物',
  subtext = '致知',
  size = 'md',
  variant = 'cinnabar',
  className = '',
}: ScholarSealProps) {
  const sizeClasses = {
    sm: 'w-7 h-7 text-[10px]',
    md: 'w-9 h-9 text-xs',
    lg: 'w-12 h-12 text-sm',
  }

  const variantClasses = {
    cinnabar:
      'bg-gradient-to-br from-[#D63B2F] via-[#C12E22] to-[#981F16] text-[#FFF9F2] border border-[#E5584B]/50 shadow-[0_3px_12px_rgba(193,46,34,0.34),inset_0_1px_0_rgba(255,255,255,0.22)]',
    ink:
      'bg-[var(--primary)] text-[var(--primary-foreground)] border border-[var(--border-strong)] shadow-[0_3px_10px_rgba(0,0,0,0.18)]',
    outline:
      'bg-[var(--accent-seal-soft)] text-[var(--accent-seal)] border-[1.5px] border-[var(--accent-seal)]/75 shadow-[0_1px_8px_rgba(193,46,34,0.12)]',
  }

  return (
    <div
      className={cn(
        'inline-flex flex-col items-center justify-center font-serif select-none tracking-tighter leading-none rounded-[4px] p-0.5 relative group transition-all duration-300 hover:scale-105 hover:-rotate-2',
        sizeClasses[size],
        variantClasses[variant],
        className
      )}
      title={`${text}${subtext}`}
    >
      {/* 仿古印泥内框细纹 */}
      <span className="absolute inset-[2px] border border-current/35 rounded-[2px] pointer-events-none" />
      <span className="font-bold tracking-tight">{text}</span>
      {subtext && <span className="font-bold mt-[-1px] tracking-tight">{subtext}</span>}
    </div>
  )
}
