import type { ReactNode } from 'react'
import { ScholarSeal } from '@/components/ui/scholar-seal'
import { cn } from '@/lib/utils'

export interface SectionHeaderProps {
  sealText: string
  sealSubtext?: string
  subtitle: string
  title: string
  description?: string
  align?: 'center' | 'left'
  className?: string
  action?: ReactNode
}

export function SectionHeader({
  sealText,
  sealSubtext = '',
  subtitle,
  title,
  description,
  align = 'center',
  className = '',
  action,
}: SectionHeaderProps) {
  const isLeft = align === 'left'

  return (
    <div
      className={cn(
        'mb-12 sm:mb-16',
        isLeft
          ? 'flex flex-col md:flex-row md:items-end justify-between gap-6 text-left'
          : 'text-center max-w-2xl mx-auto',
        className
      )}
    >
      <div className={cn(isLeft && 'max-w-xl')}>
        {/* 印签眉题 + 精致横线 */}
        <div
          className={cn(
            'inline-flex items-center gap-2.5 mb-4',
            !isLeft && 'justify-center'
          )}
        >
          <ScholarSeal
            text={sealText}
            subtext={sealSubtext}
            size="sm"
            variant="cinnabar"
          />
          <span className="h-px w-5 bg-[var(--accent-seal)]/45" />
          <span className="font-mono text-[11px] tracking-[0.22em] text-[var(--text-muted)] uppercase">
            {subtitle}
          </span>
        </div>

        {/* 主标题 */}
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-[var(--text-heading)] tracking-tight leading-[1.2] mb-4">
          {title}
        </h2>

        {/* 描述 */}
        {description && (
          <p className="font-serif text-sm sm:text-base text-[var(--text-body)] leading-relaxed">
            {description}
          </p>
        )}
      </div>

      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}
