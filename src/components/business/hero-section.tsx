import { useRef, useEffect, lazy, Suspense } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { ScholarSeal } from '@/components/ui/scholar-seal'
import { MagneticButton } from '@/components/ui/magnetic-button'
import { ArmillarySphereSkeleton } from '@/components/effects/armillary-sphere-skeleton'
import { preloadMaintainerAssets } from '@/lib/preload'
import { COMMUNITY_INFO } from '@/data/community-data'
import { useI18n } from '@/i18n'
import { useUIStore } from '@/store/use-ui-store'
import { gsap, AnimatedCounter } from '@/animation'

const GewuArmillarySphere = lazy(() =>
  import('@/components/effects/gewu-armillary-sphere').then((mod) => ({
    default: mod.GewuArmillarySphere,
  }))
)

interface HeroSectionProps {
  onOpenMaintainer?: () => void
  onExploreDirections?: () => void
}

export function HeroSection({
  onOpenMaintainer,
  onExploreDirections,
}: HeroSectionProps) {
  const { t } = useI18n()
  const openMaintainerModal = useUIStore((s) => s.openMaintainerModal)
  const metrics = t.hero?.metrics || COMMUNITY_INFO.metrics
  const containerRef = useRef<HTMLDivElement>(null)
  const leftColRef = useRef<HTMLDivElement>(null)
  const rightColRef = useRef<HTMLDivElement>(null)
  const titleLinesRef = useRef<HTMLHeadingElement>(null)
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
        leftColRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.75, delay: 0.05 }
      )
        .fromTo(
          titleLinesRef.current?.children || [],
          { opacity: 0, y: 22 },
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.12 },
          '-=0.5'
        )
        .fromTo(
          rightColRef.current,
          { opacity: 0, scale: 0.96 },
          { opacity: 1, scale: 1, duration: 1.0, ease: 'expo.out' },
          '-=0.65'
        )
        .fromTo(
          metricsRef.current?.children || [],
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.5, stagger: 0.06 },
          '-=0.45'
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
        {/* 顶部极简坐标注行 */}
        <div className="flex items-center justify-between border-b border-[var(--line)] py-3.5 text-[10px] sm:text-[11px] font-mono tracking-[0.2em] text-[var(--ink-muted)] uppercase">
          <div className="flex items-center gap-3">
            <ScholarSeal text={t.hero.sealText || '格物'} subtext="" size="sm" variant="cinnabar" />
            <span>{t.hero.badge}</span>
          </div>
          <span className="hidden sm:inline">GEWU ACADEMY / EST. OPEN SOURCE</span>
        </div>

        {/* 主体开放式分栏：左文右 3D 雕塑（无卡片包裹） */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center min-h-[68vh] py-12 lg:py-16 gap-10 lg:gap-6">
          {/* 左侧：纪念碑级衬线标题与克制操作 */}
          <div ref={leftColRef} className="lg:col-span-6 flex flex-col items-start text-left lg:pr-8">
            <h1
              ref={titleLinesRef}
              className="font-serif text-[2.85rem] sm:text-6xl lg:text-[4.5rem] font-bold tracking-[-0.025em] text-[var(--ink)] leading-[1.08] mb-8"
            >
              <span className="block">{t.hero.titleLine1}</span>
              <span className="block mt-2 text-[var(--ink)]">{t.hero.titleLine2}</span>
            </h1>

            <div className="border-l border-[var(--accent-seal)] pl-5 mb-10 max-w-md">
              <p className="font-serif text-base sm:text-lg text-[var(--ink)] leading-relaxed mb-1.5">
                {t.hero.descriptionQuote}
              </p>
              <p className="font-sans text-sm text-[var(--ink-body)] leading-relaxed">
                {t.hero.descriptionBody}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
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

          {/* 右侧：自由悬浮于纯白画布的 3D 格物乾坤仪 */}
          <div
            ref={rightColRef}
            id="celestial-lab"
            className="lg:col-span-6 relative w-full h-[380px] sm:h-[460px] lg:h-[520px] lg:border-l lg:border-[var(--line)] lg:pl-6"
          >
            <Suspense fallback={<ArmillarySphereSkeleton />}>
              <GewuArmillarySphere interactive={true} showControls={true} />
            </Suspense>
          </div>
        </div>

        {/* 底部 4 列细线指标台账（纯线条分割，零卡片） */}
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
