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
      className="relative py-24 sm:py-32 bg-[var(--bg)]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeader
          indexLabel="§ 01"
          sealText={p.sealText}
          sealSubtext={p.sealSubtext}
          subtitle={p.subtitle}
          title={p.title}
          description={p.originStory}
        />

        {/* 暴露式 1px 十字基准线网格（零圆角卡片、零阴影） */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[var(--line)]">
          {p.pillars.map((pillar) => (
            <div
              key={pillar.number}
              className="philosophy-cell hairline-sweep group relative border-r border-b border-[var(--line)] p-8 sm:p-11 flex flex-col justify-between transition-colors duration-300 hover:bg-[var(--surface-subtle)]"
            >
              <div>
                <div className="flex items-center justify-between mb-10">
                  <span className="font-mono text-[11px] tracking-[0.2em] text-[var(--accent-seal)]">
                    {pillar.prefix}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.18em] text-[var(--ink-muted)] uppercase">
                    {pillar.tag}
                  </span>
                </div>

                {/* 大字编号 + 标题 */}
                <div className="flex items-baseline gap-4 mb-4">
                  <span className="font-serif text-4xl sm:text-5xl font-light text-[var(--ink-faint)] leading-none group-hover:text-[var(--ink)] transition-colors duration-300">
                    {pillar.number}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-[1.75rem] font-bold text-[var(--ink)] tracking-tight">
                    {pillar.title}
                  </h3>
                </div>

                <p className="font-serif text-xs sm:text-sm text-[var(--ink-muted)] mb-5">
                  {pillar.subtitle}
                </p>

                <p className="font-sans text-sm text-[var(--ink-body)] leading-relaxed mb-8 max-w-md">
                  {pillar.description}
                </p>
              </div>

              <ul className="space-y-2.5 border-t border-[var(--line)] pt-5">
                {pillar.details.map((detail, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-xs sm:text-sm text-[var(--ink-body)] font-sans"
                  >
                    <span className="font-mono text-[10px] text-[var(--ink-faint)] mt-1">
                      —
                    </span>
                    <span className="leading-relaxed">{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* 底部极简宣言细线行 */}
        <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--line)] pb-6">
          <div className="flex items-center gap-3.5">
            <ScholarSeal
              text={p.bannerSealText}
              subtext={p.bannerSealSubtext}
              size="sm"
              variant="cinnabar"
            />
            <div>
              <span className="font-serif font-bold text-sm text-[var(--ink)] mr-3">
                {p.bannerTitle}
              </span>
              <span className="font-sans text-xs text-[var(--ink-muted)]">
                {p.bannerDesc}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4 font-mono text-[10px] tracking-[0.18em] uppercase text-[var(--ink-muted)]">
            <span>{p.bannerTag1}</span>
            <span className="text-[var(--ink-faint)]">/</span>
            <span>{p.bannerTag2}</span>
          </div>
        </div>
      </div>
    </section>
  )
}
