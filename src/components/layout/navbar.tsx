import { useRef, useEffect } from 'react'
import { Menu, X, ArrowUpRight, MessageCircle, Feather } from 'lucide-react'
import { GithubIcon } from '@/components/icons/github-icon'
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
        { y: -16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' }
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
        className="fixed top-0 left-0 right-0 z-40 py-2.5 sm:py-3"
      >
        <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8">
          <nav className="mx-auto flex items-center justify-between rounded-2xl px-3 py-1.5 sm:px-4 sm:py-2 bg-[var(--nav-bg)] border border-[var(--border-strong)]/70 shadow-[0_8px_32px_-12px_rgba(0,0,0,0.12)] backdrop-blur-xl transition-all">
            {/* Logo 区域 */}
            <a
              href="#"
              className="flex items-center gap-2 group select-none cursor-pointer"
              onClick={(e) => {
                e.preventDefault()
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
            >
              <div className="relative h-7 w-7 sm:h-7.5 sm:w-7.5 rounded-lg overflow-hidden p-0.5 border border-[var(--border)] bg-[var(--card-elevated)] shadow-xs group-hover:border-amber-500/70 transition-colors">
                <img
                  src={logoImg}
                  alt={`${t.nav.title} Logo`}
                  width={30}
                  height={30}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-contain"
                />
              </div>

              <div className="flex items-center gap-1.5">
                <span className="font-serif font-bold text-sm text-[var(--text-heading)] tracking-wide group-hover:text-[var(--accent-seal)] transition-colors">
                  {t.nav.title}
                </span>
                <ScholarSeal
                  text={t.nav.sealText}
                  subtext={t.nav.sealSubtext}
                  size="sm"
                  variant="cinnabar"
                  className="hidden md:inline-flex scale-85 origin-left"
                />
              </div>
            </a>

            {/* 桌面端导航链接 */}
            <div className="hidden lg:flex items-center gap-1">
              {t.nav.links.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleLinkClick(link.href)}
                  className="px-2.5 py-1 text-xs font-serif text-[var(--text-body)] hover:text-[var(--text-heading)] rounded-md hover:bg-[var(--theme-hover-bg)] transition-all cursor-pointer whitespace-nowrap"
                >
                  {link.label}
                </button>
              ))}
            </div>

            <div className="hidden sm:flex items-center gap-1.5 lg:gap-2">
              {/* 主题切换器（素白、暖杏、玄夜 图标微型分段，仅 ~76px） */}
              <ThemeSwitcher variant="compact" />

              {/* 语言切换器（中 / EN 紧凑双段药丸，仅 ~52px） */}
              <LanguageSwitcher variant="pill" />

              <a
                href="https://github.com/gewu-academy"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 px-2.5 py-1 text-xs font-serif text-[var(--text-body)] hover:text-[var(--text-heading)] rounded-lg bg-[var(--theme-tab-bg)] hover:bg-[var(--theme-hover-bg)] border border-[var(--border)] transition-all"
                title={t.nav.githubOrg}
              >
                <GithubIcon className="w-3 h-3 text-[var(--text-body)]" />
                <span>{t.nav.github}</span>
                <ArrowUpRight className="w-2.5 h-2.5 text-[var(--text-muted)]" />
              </a>

              <button
                onClick={handleOpenMaintainer}
                onMouseEnter={preloadMaintainerAssets}
                onTouchStart={preloadMaintainerAssets}
                className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-serif font-medium text-white bg-[var(--accent-seal)] hover:brightness-110 rounded-xl shadow-[0_4px_14px_-4px_var(--accent-seal-glow)] transition-all cursor-pointer whitespace-nowrap"
              >
                <Feather className="w-3 h-3 opacity-95" />
                <span>{t.nav.maintainer}</span>
              </button>
            </div>

            {/* 移动端汉堡切换与语言/主题切换 */}
            <div className="flex lg:hidden items-center gap-1.5">
              <div className="flex sm:hidden items-center gap-1.5">
                <LanguageSwitcher variant="compact" />
                <ThemeSwitcher variant="toggle" />

                <button
                  onClick={handleOpenMaintainer}
                  className="px-2.5 py-1 text-[11px] rounded-md bg-[var(--primary)] text-[var(--primary-foreground)] font-serif font-medium shadow-xs hover:opacity-90 whitespace-nowrap"
                >
                  {t.nav.join}
                </button>
              </div>
              <button
                onClick={toggleMobileMenu}
                className="p-1.5 text-[var(--text-body)] hover:text-[var(--text-heading)] rounded-lg bg-[var(--theme-tab-bg)] border border-[var(--border)]"
                aria-label="切换菜单"
              >
                {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* 移动端抽屉菜单 */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="fixed inset-x-4 top-20 rounded-2xl bg-[var(--dialog-bg)] p-6 border border-[var(--border)] shadow-2xl flex flex-col gap-4 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-[var(--border)]">
              <div className="flex items-center gap-2">
                <img
                  src={logoImg}
                  alt="Logo"
                  className="w-7 h-7 rounded bg-[var(--card-elevated)] p-0.5 border border-[var(--border)]"
                />
                <span className="font-serif font-bold text-[var(--text-heading)] text-sm">
                  {t.nav.title}
                </span>
              </div>
              <ScholarSeal text={t.nav.sealText} subtext="致知" size="sm" variant="cinnabar" />
            </div>

            {/* 抽屉内主题切换器 */}
            <ThemeSwitcher variant="drawer" />

            {/* 抽屉内语言切换器 */}
            <LanguageSwitcher variant="drawer" />

            <div className="flex flex-col gap-1 pt-1 border-t border-[var(--border)]">
              {t.nav.links.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleLinkClick(link.href)}
                  className="flex items-center justify-between w-full p-2.5 text-left text-sm font-serif text-[var(--text-body)] hover:text-[var(--text-heading)] rounded-xl hover:bg-[var(--theme-hover-bg)] transition-colors cursor-pointer"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                </button>
              ))}
            </div>

            <div className="pt-3 border-t border-[var(--border)] flex flex-col gap-2.5">
              <button
                onClick={() => {
                  setMobileMenuOpen(false)
                  handleOpenMaintainer()
                }}
                onTouchStart={preloadMaintainerAssets}
                className="w-full py-2.5 rounded-xl bg-[var(--primary)] text-[var(--primary-foreground)] font-serif font-medium text-sm flex items-center justify-center gap-2 shadow-sm hover:opacity-90 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 text-amber-300 dark:text-[var(--primary-foreground)] opacity-95" />
                <span>{t.nav.apply}</span>
              </button>

              <a
                href="https://github.com/gewu-academy"
                target="_blank"
                rel="noreferrer"
                className="w-full py-2.5 rounded-xl bg-[var(--theme-tab-bg)] hover:bg-[var(--theme-hover-bg)] text-[var(--text-body)] hover:text-[var(--text-heading)] font-serif text-sm flex items-center justify-center gap-2 border border-[var(--border)] transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
                <span>{t.nav.githubOrg}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
