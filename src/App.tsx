import { lazy, Suspense, useEffect } from 'react'
import { AuroraBackdrop } from '@/components/effects/aurora-backdrop'
import { InkRippleCanvas } from '@/components/effects/ink-ripple-canvas'
import { KineticMarquee } from '@/components/effects/kinetic-marquee'
import { ScrollProgress } from '@/components/effects/scroll-progress'
import { Navbar } from '@/components/layout/navbar'
import { Footer } from '@/components/layout/footer'
import { MobileDock } from '@/components/layout/mobile-dock'
import { HeroSection } from '@/components/business/hero-section'
import { PhilosophySection } from '@/components/business/philosophy-section'
import { TechDirectionsSection } from '@/components/business/tech-directions-section'
import { SectionHeader } from '@/components/ui/section-header'
import { LazySection } from '@/components/ui/lazy-section'
import { I18nProvider, useI18n } from '@/i18n'
import { useUIStore } from '@/store/use-ui-store'
import { idlePreload, preloadMaintainerAssets } from '@/lib/preload'

const GewuOracleLot = lazy(() =>
  import('@/components/business/gewu-oracle-lot').then((m) => ({ default: m.GewuOracleLot }))
)
const ProjectsSection = lazy(() =>
  import('@/components/business/projects-section').then((m) => ({ default: m.ProjectsSection }))
)
const CareerPathwaySection = lazy(() =>
  import('@/components/business/career-pathway-section').then((m) => ({
    default: m.CareerPathwaySection,
  }))
)
const CollaborationSection = lazy(() =>
  import('@/components/business/collaboration-section').then((m) => ({
    default: m.CollaborationSection,
  }))
)
const FAQSection = lazy(() =>
  import('@/components/business/faq-section').then((m) => ({ default: m.FAQSection }))
)
const MaintainerDialog = lazy(() =>
  import('@/components/business/maintainer-dialog').then((m) => ({ default: m.MaintainerDialog }))
)

function AppContent() {
  const { t } = useI18n()
  const isMaintainerOpen = useUIStore((s) => s.isMaintainerOpen)
  const openMaintainerModal = useUIStore((s) => s.openMaintainerModal)
  const closeMaintainerModal = useUIStore((s) => s.closeMaintainerModal)

  useEffect(() => {
    idlePreload(() => {
      preloadMaintainerAssets()
    })
  }, [])

  const handleExploreDirections = () => {
    const el = document.getElementById('tech-directions')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="relative min-h-screen text-[var(--ink-body)] bg-[var(--bg)] selection:bg-[var(--ink)] selection:text-[var(--bg)] overflow-x-hidden font-sans transition-colors duration-250">
      {/* 顶部 1px 阅读进度基准线 */}
      <ScrollProgress />

      {/* 纵向建筑基准线 */}
      <AuroraBackdrop />

      {/* 克制的 1px 单色点击几何涟漪 */}
      <InkRippleCanvas opacity={0.22} />

      {/* 全宽贴顶单线导航栏 */}
      <Navbar onOpenMaintainer={openMaintainerModal} />

      {/* 页面主体 */}
      <main className="relative z-10 flex flex-col">
        {/* 首屏：开放式画廊分栏 + 自由悬浮 3D 乾坤仪 */}
        <HeroSection
          onOpenMaintainer={openMaintainerModal}
          onExploreDirections={handleExploreDirections}
        />

        {/* 纯白极简细线跑马灯带 */}
        <KineticMarquee />

        {/* § 01 书院宗要：十字基准线网格 */}
        <PhilosophySection />

        {/* § 02 格物四修：无框下划线切换 + 开放式分栏 */}
        <TechDirectionsSection onOpenMaintainer={openMaintainerModal} />

        {/* § 02.5 格物问策：印本风格单线灵签 */}
        <LazySection
          id="oracle-lot"
          minHeight="480px"
          className="relative py-24 sm:py-32 bg-[var(--bg)]"
          fallback={
            <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-20 font-mono text-[11px] tracking-[0.2em] text-[var(--ink-muted)] uppercase">
              LOADING ORACLE ...
            </div>
          }
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
            <SectionHeader
              indexLabel="§ 02.5"
              sealText={t.oracle.sealText}
              sealSubtext={t.oracle.sealSubtext}
              subtitle={t.oracle.subtitle}
              title={t.oracle.title}
              description={t.oracle.desc}
            />

            <Suspense
              fallback={
                <div className="h-64 flex items-center font-mono text-xs text-[var(--ink-muted)]">
                  LOADING ...
                </div>
              }
            >
              <GewuOracleLot />
            </Suspense>
          </div>
        </LazySection>

        {/* § 03 经世实作：通栏索引台账 */}
        <LazySection id="projects" minHeight="550px">
          <Suspense fallback={null}>
            <ProjectsSection onOpenMaintainer={openMaintainerModal} />
          </Suspense>
        </LazySection>

        {/* § 04 修己致远：4 列细线路径 + 对比表 */}
        <LazySection id="pathway" minHeight="500px">
          <Suspense fallback={null}>
            <CareerPathwaySection onOpenMaintainer={openMaintainerModal} />
          </Suspense>
        </LazySection>

        {/* § 05 同窗雅集：双栏单线分割 */}
        <LazySection id="collaboration" minHeight="450px">
          <Suspense fallback={null}>
            <CollaborationSection onOpenMaintainer={openMaintainerModal} />
          </Suspense>
        </LazySection>

        {/* § 06 问道解惑：无框线条手风琴 */}
        <LazySection id="faq" minHeight="400px">
          <Suspense fallback={null}>
            <FAQSection />
          </Suspense>
        </LazySection>
      </main>

      {/* 页脚 */}
      <Footer />

      {/* 移动端底部便携栏 */}
      <MobileDock
        onOpenMaintainer={openMaintainerModal}
        onExploreDirections={handleExploreDirections}
      />

      {/* 山长拜帖弹窗 */}
      {isMaintainerOpen && (
        <Suspense fallback={null}>
          <MaintainerDialog
            isOpen={isMaintainerOpen}
            onClose={closeMaintainerModal}
          />
        </Suspense>
      )}
    </div>
  )
}

export default function App() {
  return (
    <I18nProvider>
      <AppContent />
    </I18nProvider>
  )
}
