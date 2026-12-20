import { ArrowRight } from 'lucide-react'
import { SectionHeader } from '@/components/ui/section-header'
import { preloadMaintainerAssets } from '@/lib/preload'
import { useI18n } from '@/i18n'
import { useUIStore } from '@/store/use-ui-store'

interface CareerPathwaySectionProps {
  onOpenMaintainer?: () => void
}

export function CareerPathwaySection({ onOpenMaintainer }: CareerPathwaySectionProps) {
  const { t } = useI18n()
  const openMaintainerModal = useUIStore((s) => s.openMaintainerModal)

  const handleOpenMaintainer = () => {
    if (onOpenMaintainer) {
      onOpenMaintainer()
    } else {
      openMaintainerModal()
    }
  }

  return (
    <section className="relative py-24 sm:py-32 bg-[var(--bg)]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeader
          indexLabel="§ 04"
          sealText={t.career.sealText}
          sealSubtext={t.career.sealSubtext}
          subtitle={t.career.subtitle}
          title={t.career.title}
          description={t.career.desc}
        />

        {/* 4 列细线阶梯路径（无圆角卡片、仅共享 1px 边框） */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[var(--line)] mb-16">
          {t.career.steps.map((step, idx) => (
            <div
              key={step.num}
              className="hairline-sweep border-r border-b border-[var(--line)] p-7 sm:p-8 flex flex-col justify-between transition-colors duration-300 hover:bg-[var(--surface-subtle)]"
            >
              <div>
                <div className="flex items-center justify-between mb-8">
                  <span className="font-serif text-2xl font-bold text-[var(--accent-seal)]">
                    {step.num}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-[var(--ink-muted)]">
                    STEP 0{idx + 1}
                  </span>
                </div>

                <h3 className="font-serif text-lg font-bold text-[var(--ink)] mb-3">
                  {step.title}
                </h3>
                <p className="font-sans text-xs sm:text-sm text-[var(--ink-body)] leading-relaxed">
                  {step.desc}
                </p>
              </div>

              <div className="pt-5 mt-8 border-t border-[var(--line)] font-mono text-[10px] tracking-[0.18em] uppercase text-[var(--ink-muted)]">
                {t.career.loopTag}
              </div>
            </div>
          ))}
        </div>

        {/* 纯线条对比表：传统困境 vs 格物书院 */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[var(--line-strong)]">
            <div>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[var(--ink)] mb-1.5">
                {t.career.diffTitle}
              </h3>
              <p className="font-sans text-xs sm:text-sm text-[var(--ink-muted)]">
                {t.career.diffDesc}
              </p>
            </div>
            <button
              onClick={handleOpenMaintainer}
              onMouseEnter={preloadMaintainerAssets}
              onTouchStart={preloadMaintainerAssets}
              className="hairline-link shrink-0 text-xs sm:text-sm font-serif font-medium text-[var(--ink)] cursor-pointer group"
            >
              <span>{t.career.mentorCta}</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          <div className="divide-y divide-[var(--line)] border-b border-[var(--line)]">
            {t.career.differences.map((diff, idx) => (
              <div
                key={idx}
                className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 py-5 items-baseline"
              >
                <span className="hidden md:block md:col-span-1 font-mono text-[11px] text-[var(--ink-faint)]">
                  0{idx + 1}
                </span>
                <div className="md:col-span-5 text-xs sm:text-sm text-[var(--ink-muted)] line-through decoration-[var(--ink-faint)]">
                  {diff.traditional}
                </div>
                <div className="hidden md:flex md:col-span-1 justify-center font-mono text-xs text-[var(--ink-faint)]">
                  →
                </div>
                <div className="md:col-span-5 font-serif text-sm sm:text-[15px] text-[var(--ink)] font-medium">
                  {diff.gewu}
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4 font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--ink-muted)]">
            {t.career.companionNote}
          </div>
        </div>
      </div>
    </section>
  )
}
