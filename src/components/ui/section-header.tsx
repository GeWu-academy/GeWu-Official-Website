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
  indexLabel?: string
}

/**
 * Awwwards 级编辑章节标头：顶部 1px 通栏基准线 + 坐标索引 + 锐利衬线大标题
 */
export function SectionHeader({
  sealText,
  sealSubtext = '',
  subtitle,
  title,
  description,
  className = '',
  action,
  indexLabel,
}: SectionHeaderProps) {
  return (
    <div className={cn('mb-14 sm:mb-20', className)}>
      {/* 章节顶栏基准线 */}
      <div className="flex items-center justify-between border-t border-[var(--line-strong)] pt-4 pb-10 sm:pb-12">
        <div className="flex items-center gap-3">
          {indexLabel && (
            <span className="font-mono text-[11px] tracking-[0.2em] text-[var(--accent-seal)]">
              {indexLabel}
            </span>
          )}
          <span className="font-mono text-[11px] tracking-[0.22em] text-[var(--ink-muted)] uppercase">
            {subtitle}
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <ScholarSeal
            text={sealText}
            subtext={sealSubtext}
            size="sm"
            variant="outline"
          />
        </div>
      </div>

      {/* 主标题与副说明分栏排版 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
        <div className="lg:col-span-7">
          <h2 className="font-serif text-[2.1rem] sm:text-5xl font-bold text-[var(--ink)] tracking-[-0.02em] leading-[1.12]">
            {title}
          </h2>
        </div>

        <div className="lg:col-span-5 flex flex-col items-start lg:items-end justify-end gap-5">
          {description && (
            <p className="font-sans text-sm sm:text-[15px] text-[var(--ink-body)] leading-relaxed lg:text-right max-w-md">
              {description}
            </p>
          )}
          {action && <div className="shrink-0">{action}</div>}
        </div>
      </div>
    </div>
  )
}
