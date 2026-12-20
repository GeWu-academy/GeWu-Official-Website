import { useRef, useEffect } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { ScholarSeal } from '@/components/ui/scholar-seal'
import { ThemeSwitcher } from '@/components/layout/theme-switcher'
import { LanguageSwitcher } from '@/components/layout/language-switcher'
import { useI18n } from '@/i18n'
import { useUIStore } from '@/store/use-ui-store'
import logoImg from '@/assets/logo.webp'
import { preloadMaintainerAssets } from '@/lib/preload'
import { gsap } from '@/animation'

interface NavbarProps {
  onOpenMaintainer?: () => void
}

/**
 * 全宽贴顶单线画廊导航栏（无浮动胶囊、无阴影、无冗余图标）
 */
export function Navbar({ onOpenMaintainer }: NavbarProps) {
  const { t } = useI18n()
  const navRef = useRef<HTMLElement>(null)
  const isMobileMenuOpen = useUIStore((s) => s.isMobileMenuOpen)
  const setMobileMenuOpen = useUIStore((s) => s.setMobileMenuOpen)
  const toggleMobileMenu = useUIStore((s) => s.toggleMobileMenu)
  const openMaintainerModal = useUIStore((s) => s.openMaintainerModal)

  useEffect(() => {
    if (!navRef.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        navRef.current,
        { y: -12, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }
      )
    })
    return () => ctx.revert()
  }, [])

  const handleOpenMaintainer = () => {
    if (onOpenMaintainer) {
      onOpenMaintainer()
    } else {
      openMaintainerModal()
    }
  }

  const handleLinkClick = (href: string) => {
    setMobileMenuOpen(false)
    const el = document.querySelector(href)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      <header
        ref={navRef}
        className="fixed top-0 left-0 right-0 z-40 bg-[var(--nav-bg)] backdrop-blur-sm border-b border-[var(--line)]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center justify-between h-12 sm:h-[52px]">
            {/* 左侧：品牌字标 + 极简平涂印章 */}
            <a
              href="#"
              className="flex items-center gap-2.5 group select-none cursor-pointer"
              onClick={(e) => {
                e.preventDefault()
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
            >
              <img
                src={logoImg}
                alt={`${t.nav.title} Logo`}
                width={24}
                height={24}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="h-5 w-5 sm:h-6 sm:w-6 object-contain opacity-90"
              />
              <span className="font-serif font-bold text-sm sm:text-[15px] text-[var(--ink)] tracking-[0.06em]">
                {t.nav.title}
              </span>
              <ScholarSeal
                text={t.nav.sealText}
                subtext={t.nav.sealSubtext}
                size="sm"
                variant="cinnabar"
                className="hidden sm:inline-flex"
              />
            </a>

            {/* 中间：纯粹文字导航（悬停底部细线扫入） */}
            <div className="hidden lg:flex items-center gap-7">
              {t.nav.links.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleLinkClick(link.href)}
                  className="hairline-link text-xs font-serif text-[var(--ink-body)] hover:text-[var(--ink)] tracking-[0.06em] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* 右侧：平直分割控制 + 直角黑底主按钮 */}
            <div className="hidden sm:flex items-center gap-4">
              <ThemeSwitcher variant="compact" />
              <span className="h-3 w-px bg-[var(--line)]" aria-hidden="true" />
              <LanguageSwitcher variant="pill" />
              <span className="h-3 w-px bg-[var(--line)]" aria-hidden="true" />
              <a
                href="https://github.com/gewu-academy"
                target="_blank"
                rel="noreferrer"
                className="hairline-link text-xs font-mono text-[var(--ink-body)] hover:text-[var(--ink)] tracking-wider"
                title={t.nav.githubOrg}
              >
                <span>{t.nav.github}</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
              <button
                onClick={handleOpenMaintainer}
                onMouseEnter={preloadMaintainerAssets}
                onTouchStart={preloadMaintainerAssets}
                className="px-3 py-1.5 text-xs font-serif font-medium tracking-[0.06em] bg-[var(--ink)] text-[var(--bg)] hover:bg-[var(--accent-seal)] transition-colors duration-250 cursor-pointer whitespace-nowrap rounded-none"
              >
                {t.nav.maintainer}
              </button>
            </div>

            {/* 移动端控制 */}
            <div className="flex lg:hidden items-center gap-2">
              <div className="flex sm:hidden items-center gap-1.5">
                <LanguageSwitcher variant="compact" />
                <ThemeSwitcher variant="toggle" />
              </div>
              <button
                onClick={toggleMobileMenu}
                className="p-2 text-[var(--ink)] hover:text-[var(--accent-seal)] transition-colors cursor-pointer"
                aria-label="切换菜单"
              >
                {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* 移动端极简全宽菜单面板 */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden bg-[var(--bg)] flex flex-col">
          <div className="flex items-center justify-between px-5 h-14 border-b border-[var(--line)]">
            <div className="flex items-center gap-2">
              <span className="font-serif font-bold text-sm text-[var(--ink)] tracking-wider">
                {t.nav.title}
              </span>
              <ScholarSeal text={t.nav.sealText} subtext="致知" size="sm" variant="cinnabar" />
            </div>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 text-[var(--ink)] cursor-pointer"
              aria-label="关闭菜单"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-8 flex flex-col justify-between gap-10">
            <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
              {t.nav.links.map((link, idx) => (
                <button
                  key={link.href}
                  onClick={() => handleLinkClick(link.href)}
                  className="flex items-center justify-between w-full py-4 text-left cursor-pointer group"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                      0{idx + 1}
                    </span>
                    <span className="font-serif text-xl font-medium text-[var(--ink)]">
                      {link.label}
                    </span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[var(--ink-muted)]" />
                </button>
              ))}
            </div>

            <div className="space-y-6">
              <ThemeSwitcher variant="drawer" />
              <LanguageSwitcher variant="drawer" />
              <button
                onClick={() => {
                  setMobileMenuOpen(false)
                  handleOpenMaintainer()
                }}
                onTouchStart={preloadMaintainerAssets}
                className="w-full py-3.5 bg-[var(--ink)] text-[var(--bg)] font-serif text-sm font-medium tracking-[0.12em] cursor-pointer rounded-none"
              >
                {t.nav.apply}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
