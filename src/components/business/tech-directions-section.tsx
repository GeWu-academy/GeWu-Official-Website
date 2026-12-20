import { useRef, useEffect } from 'react'
import { ArrowRight } from 'lucide-react'
import { SectionHeader } from '@/components/ui/section-header'
import { preloadMaintainerAssets } from '@/lib/preload'
import { TECH_STACK_DIRECTIONS } from '@/data/community-data'
import { useI18n } from '@/i18n'
import { useUIStore } from '@/store/use-ui-store'
import { animateTabSwitch } from '@/animation'

interface TechDirectionsSectionProps {
  onOpenMaintainer?: () => void
}

export function TechDirectionsSection({ onOpenMaintainer }: TechDirectionsSectionProps) {
  const { t } = useI18n()
  const activeTab = useUIStore((s) => s.activeDirectionTab)
  const setActiveTab = useUIStore((s) => s.setActiveDirectionTab)
  const openMaintainerModal = useUIStore((s) => s.openMaintainerModal)
  const contentRef = useRef<HTMLDivElement>(null)

  const td = t.techDirections
  const currentDir =
    td.directions.find((d) => d.id === activeTab) || td.directions[0]
  const rawMeta = TECH_STACK_DIRECTIONS.find((d) => d.id === currentDir.id)

  const handleOpenMaintainer = () => {
    if (onOpenMaintainer) {
      onOpenMaintainer()
    } else {
      openMaintainerModal()
    }
  }

  useEffect(() => {
    if (!contentRef.current) return
    const tween = animateTabSwitch(contentRef.current)
    return () => {
      tween.kill()
    }
  }, [activeTab])

  return (
    <section
      id="tech-directions"
      className="relative py-10 sm:py-14 bg-[var(--bg)]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          indexLabel="§ 02"
          sealText={td.sealText}
          sealSubtext={td.sealSubtext}
          subtitle={td.subtitle}
          title={td.title}
          description={td.desc}
        />

        {/* 纯线条水平索引选项卡 */}
        <div className="flex flex-wrap border-b border-[var(--line)] gap-x-6 sm:gap-x-8 gap-y-1 mb-5">
          {td.directions.map((dir, idx) => {
            const isActive = dir.id === activeTab
            return (
              <button
                key={dir.id}
                onClick={() => setActiveTab(dir.id)}
                className={`relative pb-2.5 text-left flex items-baseline gap-2 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[var(--ink)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                <span
                  className={`font-mono text-[10px] tracking-widest ${
                    isActive ? 'text-[var(--accent-seal)]' : 'text-[var(--ink-faint)]'
                  }`}
                >
                  0{idx + 1}
                </span>
                <span className="font-serif text-xs sm:text-sm font-medium tracking-wide">
                  {dir.tabLabel || dir.title}
                </span>
                {isActive && (
                  <span className="absolute inset-x-0 -bottom-px h-[2px] bg-[var(--ink)]" />
                )}
              </button>
            )
          })}
        </div>

        {/* 紧凑双栏布局 */}
        <div
          ref={contentRef}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
        >
          {/* 左侧：方向正文与实作 */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--ink-muted)] mb-2">
              <span>{currentDir.category}</span>
              <span className="text-[var(--ink-faint)]">/</span>
              <span className="text-[var(--accent-seal)]">{currentDir.badge}</span>
            </div>

            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-2">
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[var(--ink)] tracking-tight">
                {currentDir.title}
              </h3>
              <p className="font-serif text-xs text-[var(--ink-muted)] italic">
                {currentDir.subtitle}
              </p>
            </div>

            <p className="font-sans text-xs sm:text-[13px] text-[var(--ink-body)] leading-relaxed mb-4 max-w-xl">
              {currentDir.description}
            </p>

            {/* 极简架构流节点 */}
            {rawMeta?.architecturePreview && (
              <div className="mb-4 pt-3 border-t border-[var(--line)]">
                <div className="font-mono text-[9px] tracking-[0.18em] uppercase text-[var(--ink-muted)] mb-2">
                  ARCHITECTURE FLOW
                </div>
                <div className="flex flex-wrap items-center gap-y-1.5 gap-x-1.5">
                  {rawMeta.architecturePreview.nodes.map((node, idx) => (
                    <div key={node} className="flex items-center gap-1.5">
                      <span className="px-2 py-0.5 border border-[var(--line)] font-mono text-[10px] text-[var(--ink)]">
                        {node}
                      </span>
                      {idx < rawMeta.architecturePreview.nodes.length - 1 && (
                        <span className="font-mono text-[10px] text-[var(--ink-faint)]">
                          →
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 代表实作 */}
            <div className="pt-3 border-t border-[var(--line)] mb-4">
              <div className="font-mono text-[9px] tracking-[0.18em] uppercase text-[var(--ink-muted)] mb-2">
                {td.practicesTitle}
              </div>
              <ul className="space-y-1">
                {currentDir.productionPractices.slice(0, 3).map((item, idx) => (
                  <li key={idx} className="font-serif text-xs text-[var(--ink-body)]">
                    <span className="font-mono text-[10px] text-[var(--ink-faint)] mr-2">
                      0{idx + 1}
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <button
              onClick={handleOpenMaintainer}
              onMouseEnter={preloadMaintainerAssets}
              onTouchStart={preloadMaintainerAssets}
              className="hairline-link w-fit text-xs font-serif font-medium text-[var(--ink)] cursor-pointer group"
            >
              <span>{td.exploreWithMaintainer}</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          {/* 右侧：细线左侧分割的核心清单与技术索引 */}
          <div className="lg:col-span-5 lg:border-l lg:border-[var(--line)] lg:pl-8 space-y-5">
            <div>
              <h4 className="font-mono text-[10px] tracking-[0.18em] uppercase text-[var(--ink-muted)] mb-2.5">
                {td.coreCombatTitle}
              </h4>
              <ol className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
                {currentDir.highlights.map((hl, idx) => (
                  <li
                    key={idx}
                    className="py-2 flex items-baseline gap-3 text-xs text-[var(--ink-body)] font-sans"
                  >
                    <span className="font-mono text-[10px] text-[var(--accent-seal)] shrink-0">
                      0{idx + 1}
                    </span>
                    <span className="leading-snug">{hl}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <h4 className="font-mono text-[10px] tracking-[0.18em] uppercase text-[var(--ink-muted)] mb-2">
                {td.techMatrixTitle}
              </h4>
              <div className="flex flex-wrap gap-x-2.5 gap-y-1 font-mono text-[11px] text-[var(--ink)]">
                {currentDir.coreTechnologies.map((tech, idx) => (
                  <span key={tech} className="inline-flex items-center gap-2.5">
                    <span>{tech}</span>
                    {idx < currentDir.coreTechnologies.length - 1 && (
                      <span className="text-[var(--ink-faint)]">/</span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
