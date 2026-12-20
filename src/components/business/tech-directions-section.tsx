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
      className="relative py-24 sm:py-32 bg-[var(--bg)]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeader
          indexLabel="§ 02"
          sealText={td.sealText}
          sealSubtext={td.sealSubtext}
          subtitle={td.subtitle}
          title={td.title}
          description={td.desc}
        />

        {/* 纯线条水平索引选项卡（底部滑动细线指示，无胶囊按钮） */}
        <div className="flex flex-wrap border-b border-[var(--line)] gap-x-8 sm:gap-x-12 gap-y-2 mb-12">
          {td.directions.map((dir, idx) => {
            const isActive = dir.id === activeTab
            return (
              <button
                key={dir.id}
                onClick={() => setActiveTab(dir.id)}
                className={`relative pb-4 text-left flex items-baseline gap-2.5 transition-colors cursor-pointer ${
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
                <span className="font-serif text-sm sm:text-base font-medium tracking-wide">
                  {dir.tabLabel || dir.title}
                </span>
                {isActive && (
                  <span className="absolute inset-x-0 -bottom-px h-[2px] bg-[var(--ink)]" />
                )}
              </button>
            )
          })}
        </div>

        {/* 开放画布左右分栏（无卡片外框） */}
        <div
          ref={contentRef}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start"
        >
          {/* 左侧：方向正文与实作 */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div className="flex items-center gap-3 font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--ink-muted)] mb-5">
              <span>{currentDir.category}</span>
              <span className="text-[var(--ink-faint)]">/</span>
              <span className="text-[var(--accent-seal)]">{currentDir.badge}</span>
            </div>

            <h3 className="font-serif text-3xl sm:text-4xl font-bold text-[var(--ink)] tracking-tight mb-3">
              {currentDir.title}
            </h3>

            <p className="font-serif text-xs sm:text-sm text-[var(--ink-muted)] mb-6 italic">
              {currentDir.subtitle}
            </p>

            <p className="font-sans text-sm sm:text-[15px] text-[var(--ink-body)] leading-relaxed mb-10 max-w-xl">
              {currentDir.description}
            </p>

            {/* 极简架构流节点（单线箭头连接） */}
            {rawMeta?.architecturePreview && (
              <div className="mb-10 pt-5 border-t border-[var(--line)]">
                <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--ink-muted)] mb-4">
                  ARCHITECTURE FLOW
                </div>
                <div className="flex flex-wrap items-center gap-y-3 gap-x-2">
                  {rawMeta.architecturePreview.nodes.map((node, idx) => (
                    <div key={node} className="flex items-center gap-2">
                      <span className="px-2.5 py-1 border border-[var(--line)] font-mono text-[11px] text-[var(--ink)]">
                        {node}
                      </span>
                      {idx < rawMeta.architecturePreview.nodes.length - 1 && (
                        <span className="font-mono text-xs text-[var(--ink-faint)]">
                          →
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 代表实作 */}
            <div className="pt-5 border-t border-[var(--line)] mb-8">
              <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--ink-muted)] mb-3">
                {td.practicesTitle}
              </div>
              <ul className="space-y-1.5">
                {currentDir.productionPractices.slice(0, 3).map((item, idx) => (
                  <li key={idx} className="font-serif text-xs sm:text-sm text-[var(--ink-body)]">
                    <span className="font-mono text-[10px] text-[var(--ink-faint)] mr-2.5">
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
              className="hairline-link w-fit text-xs sm:text-sm font-serif font-medium text-[var(--ink)] cursor-pointer group"
            >
              <span>{td.exploreWithMaintainer}</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          {/* 右侧：细线左侧分割的核心清单与技术索引 */}
          <div className="lg:col-span-5 lg:border-l lg:border-[var(--line)] lg:pl-12 space-y-10">
            <div>
              <h4 className="font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--ink-muted)] mb-5">
                {td.coreCombatTitle}
              </h4>
              <ol className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
                {currentDir.highlights.map((hl, idx) => (
                  <li
                    key={idx}
                    className="py-3.5 flex items-baseline gap-4 text-xs sm:text-sm text-[var(--ink-body)] font-sans"
                  >
                    <span className="font-mono text-[10px] text-[var(--accent-seal)] shrink-0">
                      0{idx + 1}
                    </span>
                    <span className="leading-relaxed">{hl}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <h4 className="font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--ink-muted)] mb-4">
                {td.techMatrixTitle}
              </h4>
              <div className="flex flex-wrap gap-x-4 gap-y-2 font-mono text-xs text-[var(--ink)]">
                {currentDir.coreTechnologies.map((tech, idx) => (
                  <span key={tech} className="inline-flex items-center gap-4">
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
