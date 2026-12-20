import { useRef, useEffect } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { ScholarSeal } from '@/components/ui/scholar-seal'
import { MagneticButton } from '@/components/ui/magnetic-button'
import { preloadMaintainerAssets } from '@/lib/preload'
import { COMMUNITY_INFO } from '@/data/community-data'
import { useI18n } from '@/i18n'
import { useUIStore } from '@/store/use-ui-store'
import { gsap, AnimatedCounter } from '@/animation'

interface HeroSectionProps {
  onOpenMaintainer?: () => void
  onExploreDirections?: () => void
}

/**
 * 纯白极简排版首屏（无 3D 模型 · 无大卡片包裹 · 仅线条与留白）
 */
export function HeroSection({
  onOpenMaintainer,
  onExploreDirections,
}: HeroSectionProps) {
  const { t } = useI18n()
  const openMaintainerModal = useUIStore((s) => s.openMaintainerModal)
  const metrics = t.hero?.metrics || COMMUNITY_INFO.metrics
  const containerRef = useRef<HTMLDivElement>(null)
  const titleLinesRef = useRef<HTMLHeadingElement>(null)
  const subRef = useRef<HTMLDivElement>(null)
  const metricsRef = useRef<HTMLDivElement>(null)

  const handleOpenMaintainer = () => {
    if (onOpenMaintainer) {
      onOpenMaintainer()
    } else {
      openMaintainerModal()
    }
  }

  const handleExploreDirections = () => {
    if (onExploreDirections) {
      onExploreDirections()
    } else {
      const el = document.getElementById('tech-directions')
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.fromTo(
        titleLinesRef.current?.children || [],
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.85, stagger: 0.12, delay: 0.05 }
      )
        .fromTo(
          subRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.7 },
          '-=0.45'
        )
        .fromTo(
          metricsRef.current?.children || [],
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.5, stagger: 0.06 },
          '-=0.35'
        )
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={containerRef}
      className="relative pt-16 sm:pt-20 bg-[var(--bg)]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* 顶部单行坐标注栏 */}
        <div className="flex items-center justify-between border-b border-[var(--line)] py-3.5 text-[10px] sm:text-[11px] font-mono tracking-[0.2em] text-[var(--ink-muted)] uppercase">
          <div className="flex items-center gap-3">
            <ScholarSeal text={t.hero.sealText || '格物'} subtext="" size="sm" variant="cinnabar" />
            <span>{t.hero.badge}</span>
          </div>
          <span className="hidden sm:inline">GEWU ACADEMY / OPEN SOURCE</span>
        </div>

        {/* 主体纪念碑排版区（极简克制 · 大面积留白） */}
        <div className="py-20 sm:py-28 lg:py-36">
          <h1
            ref={titleLinesRef}
            className="font-serif text-[3rem] sm:text-[4.5rem] lg:text-[6.25rem] font-bold tracking-[-0.03em] text-[var(--ink)] leading-[1.06] max-w-5xl"
          >
            <span className="block">{t.hero.titleLine1}</span>
            <span className="block mt-2 sm:mt-3">{t.hero.titleLine2}</span>
          </h1>

          {/* 副文与行动栏：细线顶分两栏 */}
          <div
            ref={subRef}
            className="mt-12 sm:mt-16 pt-8 border-t border-[var(--line)] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end"
          >
            <div className="lg:col-span-6 border-l border-[var(--accent-seal)] pl-5">
              <p className="font-serif text-base sm:text-lg text-[var(--ink)] leading-relaxed mb-1.5">
                {t.hero.descriptionQuote}
              </p>
              <p className="font-sans text-sm text-[var(--ink-body)] leading-relaxed max-w-md">
                {t.hero.descriptionBody}
              </p>
            </div>

            <div className="lg:col-span-6 flex flex-wrap items-center lg:justify-end gap-4">
              <MagneticButton variant="primary" size="lg" onClick={handleExploreDirections}>
                <span>{t.hero.exploreBtn}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
              </MagneticButton>

              <MagneticButton
                variant="secondary"
                size="lg"
                onClick={handleOpenMaintainer}
                onMouseEnter={preloadMaintainerAssets}
                onTouchStart={preloadMaintainerAssets}
              >
                <span>{t.hero.maintainerBtn}</span>
              </MagneticButton>

              <a
                href="https://github.com/gewu-academy"
                target="_blank"
                rel="noreferrer"
                className="hairline-link text-xs font-mono tracking-[0.12em] uppercase text-[var(--ink-muted)] hover:text-[var(--ink)] ml-1"
              >
                <span>{t.hero.prBtn}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* 底部 4 列细线指标行 */}
        <div
          ref={metricsRef}
          className="grid grid-cols-2 lg:grid-cols-4 border-t border-[var(--line)] divide-y lg:divide-y-0 lg:divide-x divide-[var(--line)]"
        >
          {metrics.map((m, idx) => (
            <div
              key={m.label}
              className="py-6 sm:py-8 px-2 sm:px-6 first:pl-0 last:pr-0 flex flex-col gap-1.5"
            >
              <span className="font-mono text-[10px] tracking-[0.22em] text-[var(--ink-muted)]">
                0{idx + 1} / {m.unit}
              </span>
              <div className="font-serif text-2xl sm:text-3xl font-bold text-[var(--ink)] tracking-tight">
                <AnimatedCounter value={m.value} />
              </div>
              <span className="font-serif text-xs text-[var(--ink-muted)]">
                {m.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
