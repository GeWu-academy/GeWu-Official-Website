import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { ScholarSeal } from '@/components/ui/scholar-seal'
import { LanguageSwitcher } from '@/components/layout/language-switcher'
import logoImg from '@/assets/logo.webp'
import { useI18n } from '@/i18n'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  const { t } = useI18n()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative border-t border-[var(--line-strong)] bg-[var(--footer-bg)]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 md:divide-x md:divide-[var(--line)]">
          {/* 左侧：品牌与宣言 */}
          <div className="md:col-span-6 py-14 md:pr-12 space-y-5 border-b md:border-b-0 border-[var(--line)]">
            <div className="flex items-center gap-3">
              <img
                src={logoImg}
                alt={t.nav.title}
                width={28}
                height={28}
                loading="lazy"
                decoding="async"
                className="h-7 w-7 object-contain"
              />
              <span className="font-serif font-bold text-[var(--ink)] text-lg tracking-wide">
                {t.nav.title}
              </span>
              <ScholarSeal
                text={t.footer.sealText}
                subtext={t.footer.sealSubtext}
                size="sm"
                variant="cinnabar"
              />
            </div>

            <p className="font-serif text-xl sm:text-2xl text-[var(--ink)] tracking-wide">
              {t.footer.motto}
            </p>

            <p className="text-xs sm:text-sm text-[var(--ink-muted)] font-sans max-w-md leading-relaxed">
              {t.footer.desc}
            </p>
          </div>

          {/* 中间：研习方向 */}
          <div className="md:col-span-3 py-10 md:py-14 md:px-8 border-b md:border-b-0 border-[var(--line)] space-y-4">
            <h4 className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--ink-muted)]">
              01 / {t.footer.colTechTitle}
            </h4>
            <ul className="space-y-2.5 text-sm font-serif text-[var(--ink-body)]">
              {t.techDirections.directions.map((dir) => (
                <li key={dir.id}>
                  <a
                    href="#tech-directions"
                    className="hairline-link hover:text-[var(--ink)] transition-colors"
                  >
                    {dir.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 右侧：社区链接 */}
          <div className="md:col-span-3 py-10 md:py-14 md:pl-8 space-y-4">
            <h4 className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--ink-muted)]">
              02 / {t.footer.colCommunityTitle}
            </h4>
            <ul className="space-y-2.5 text-sm font-serif text-[var(--ink-body)]">
              <li>
                <a
                  href="https://github.com/gewu-academy"
                  target="_blank"
                  rel="noreferrer"
                  className="hairline-link hover:text-[var(--ink)] transition-colors"
                >
                  <span>{t.footer.linkGithub}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                </a>
              </li>
              <li>
                <a href="#projects" className="hairline-link hover:text-[var(--ink)] transition-colors">
                  {t.footer.linkProjects}
                </a>
              </li>
              <li>
                <a href="#oracle-lot" className="hairline-link hover:text-[var(--ink)] transition-colors">
                  {t.footer.linkOracle}
                </a>
              </li>
              <li>
                <a href="#faq" className="hairline-link hover:text-[var(--ink)] transition-colors">
                  {t.footer.linkFaq}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* 底部版权基准栏 */}
        <div className="border-t border-[var(--line)] py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] font-mono text-[var(--ink-muted)]">
          <div className="flex flex-wrap items-center gap-3">
            <span>© {CURRENT_YEAR} {t.footer.copyright}</span>
            <span className="text-[var(--ink-faint)]">/</span>
            <span className="font-serif">{t.footer.builtWith}</span>
          </div>

          <div className="flex items-center gap-5">
            <LanguageSwitcher variant="pill" />
            <button
              onClick={scrollToTop}
              className="hairline-link text-[var(--ink)] cursor-pointer"
            >
              <span>{t.footer.backToTop}</span>
              <ArrowUp className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
