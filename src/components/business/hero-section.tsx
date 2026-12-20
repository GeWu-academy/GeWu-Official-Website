import { useRef, useEffect } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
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
      className="relative pt-12 sm:pt-[52px] bg-[var(--bg)]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 顶部单行坐标注栏 */}
        <div className="flex items-center justify-between border-b border-[var(--line)] py-2 text-[10px] font-mono tracking-[0.18em] text-[var(--ink-muted)] uppercase">
          <span>{t.hero.badge}</span>
          <span className="hidden sm:inline">GEWU ACADEMY / OPEN SOURCE</span>
        </div>

        {/* 主体紧凑双栏排版区 */}
        <div className="py-8 sm:py-10 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end">
          <div className="lg:col-span-7">
            <h1
              ref={titleLinesRef}
              className="font-serif text-[2rem] sm:text-[2.75rem] lg:text-[3.25rem] font-bold tracking-[-0.025em] text-[var(--ink)] leading-[1.12]"
            >
              <span className="block">{t.hero.titleLine1}</span>
              <span className="block mt-1">{t.hero.titleLine2}</span>
            </h1>
          </div>

          <div
            ref={subRef}
            className="lg:col-span-5 flex flex-col gap-4"
          >
            <div className="border-l border-[var(--accent-seal)] pl-3.5">
              <p className="font-serif text-sm sm:text-[15px] text-[var(--ink)] leading-snug mb-1">
                {t.hero.descriptionQuote}
              </p>
              <p className="font-sans text-xs sm:text-[13px] text-[var(--ink-body)] leading-relaxed">
                {t.hero.descriptionBody}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <MagneticButton variant="primary" size="md" onClick={handleExploreDirections}>
                <span>{t.hero.exploreBtn}</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-1" />
              </MagneticButton>

              <MagneticButton
                variant="secondary"
                size="md"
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
                className="hairline-link text-[11px] font-mono tracking-[0.1em] uppercase text-[var(--ink-muted)] hover:text-[var(--ink)] ml-1"
              >
                <span>{t.hero.prBtn}</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

        {/* 底部 4 列紧凑细线指标行 */}
        <div
          ref={metricsRef}
          className="grid grid-cols-2 lg:grid-cols-4 border-t border-[var(--line)] divide-y lg:divide-y-0 lg:divide-x divide-[var(--line)]"
        >
          {metrics.map((m, idx) => (
            <div
              key={m.label}
              className="py-3.5 sm:py-4 px-2 sm:px-4 first:pl-0 last:pr-0 flex items-baseline justify-between gap-2"
            >
              <div className="flex flex-col gap-0.5">
                <span className="font-mono text-[10px] tracking-[0.16em] text-[var(--ink-muted)]">
                  0{idx + 1} / {m.unit}
                </span>
                <span className="font-serif text-[11px] text-[var(--ink-muted)]">
                  {m.label}
                </span>
              </div>
              <div className="font-serif text-lg sm:text-xl font-bold text-[var(--ink)] tracking-tight shrink-0">
                <AnimatedCounter value={m.value} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
