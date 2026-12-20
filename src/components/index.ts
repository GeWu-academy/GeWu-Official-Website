/**
 * 格物书院 · 组件分层导出入口
 *
 * 目录约定：
 * - ui/       基础组件（原子级设计系统原语，不含业务数据与耦合逻辑）
 * - effects/  视觉特效组件（Canvas / 3D / 氛围光晕 / 滚动态进度 / 跑马灯）
 * - layout/   布局框架组件（导航栏 / 页脚 / 移动端底栏 / 主题与语言切换）
 * - icons/    品牌与外部矢量图标组件
 * - business/ 业务板块组件（直接对应官网业务语义与页面模块）
 */

// 1. 基础组件 (Base / UI Primitives)
export { Badge, type BadgeProps } from './ui/badge'
export { Button, buttonVariants } from './ui/button'
export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent } from './ui/card'
export { LazySection } from './ui/lazy-section'
export { MagneticButton, type MagneticButtonProps } from './ui/magnetic-button'
export { ScholarSeal } from './ui/scholar-seal'
export { SectionHeader, type SectionHeaderProps } from './ui/section-header'
export { SpotlightCard, type SpotlightCardProps } from './ui/spotlight-card'

// 2. 视觉特效组件 (Visual Effects & Atmosphere)
export { AuroraBackdrop } from './effects/aurora-backdrop'
export { InkRippleCanvas } from './effects/ink-ripple-canvas'
export { KineticMarquee } from './effects/kinetic-marquee'
export { ScrollProgress } from './effects/scroll-progress'
export { ArmillarySphereSkeleton } from './effects/armillary-sphere-skeleton'

// 3. 布局框架组件 (Layout Chrome)
export { Navbar } from './layout/navbar'
export { Footer } from './layout/footer'
export { MobileDock } from './layout/mobile-dock'
export { LanguageSwitcher } from './layout/language-switcher'
export { ThemeSwitcher } from './layout/theme-switcher'

// 4. 图标组件 (Icons)
export { GithubIcon } from './icons/github-icon'

// 5. 业务板块组件 (Business / Feature Sections)
export { HeroSection } from './business/hero-section'
export { PhilosophySection } from './business/philosophy-section'
export { TechDirectionsSection } from './business/tech-directions-section'
export { GewuOracleLot } from './business/gewu-oracle-lot'
export { ProjectsSection } from './business/projects-section'
export { CareerPathwaySection } from './business/career-pathway-section'
export { CollaborationSection } from './business/collaboration-section'
export { FAQSection } from './business/faq-section'
export { MaintainerDialog } from './business/maintainer-dialog'
