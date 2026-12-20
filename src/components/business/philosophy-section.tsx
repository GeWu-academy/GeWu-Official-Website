import { SectionHeader } from '@/components/ui/section-header'
import { ScholarSeal } from '@/components/ui/scholar-seal'
import { useI18n } from '@/i18n'
import { useScrollReveal } from '@/animation'

export function PhilosophySection() {
  const { t } = useI18n()
  const sectionRef = useScrollReveal<HTMLElement>({
    selector: '.philosophy-cell',
    stagger: 0.1,
    y: 22,
    start: 'top 84%',
  })

  const p = t.philosophy

  return (
    <section
      ref={sectionRef}
      id="philosophy"
      className="relative py-10 sm:py-14 bg-[var(--bg)]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          indexLabel="§ 01"
          sealText={p.sealText}
          sealSubtext={p.sealSubtext}
          subtitle={p.subtitle}
          title={p.title}
          description={p.originStory}
        />

        {/* 紧凑 4 列细线网格（零圆角、零阴影） */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[var(--line)]">
          {p.pillars.map((pillar) => (
            <div
              key={pillar.number}
              className="philosophy-cell hairline-sweep group relative border-r border-b border-[var(--line)] p-4 sm:p-5 flex flex-col justify-between transition-colors duration-300 hover:bg-[var(--surface-subtle)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-[10px] tracking-[0.12em] text-[var(--accent-seal)]">
                    {pillar.prefix}
                  </span>
                  <span className="font-mono text-[9px] tracking-[0.12em] text-[var(--ink-muted)] uppercase shrink-0">
                    {pillar.number}
                  </span>
                </div>

                <h3 className="font-serif text-[15px] sm:text-base font-bold text-[var(--ink)] tracking-tight mb-1">
                  {pillar.title}
                </h3>

                <p className="font-sans text-xs text-[var(--ink-body)] leading-relaxed mb-3">
                  {pillar.description}
                </p>
              </div>

              <ul className="space-y-1 border-t border-[var(--line)] pt-2.5">
                {pillar.details.map((detail, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-[11px] text-[var(--ink-muted)] font-sans leading-snug"
                  >
                    <span className="font-mono text-[9px] text-[var(--ink-faint)] mt-0.5 shrink-0">
                      —
                    </span>
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* 底部极简宣言细线行 */}
        <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--line)] pb-3">
          <div className="flex items-center gap-2.5">
            <ScholarSeal
              text={p.bannerSealText}
              subtext={p.bannerSealSubtext}
              size="sm"
              variant="cinnabar"
            />
            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
              <span className="font-serif font-bold text-xs sm:text-[13px] text-[var(--ink)]">
                {p.bannerTitle}
              </span>
              <span className="font-sans text-[11px] sm:text-xs text-[var(--ink-muted)]">
                {p.bannerDesc}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--ink-muted)] shrink-0">
            <span>{p.bannerTag1}</span>
            <span className="text-[var(--ink-faint)]">/</span>
            <span>{p.bannerTag2}</span>
          </div>
        </div>
      </div>
    </section>
  )
}
