import { useState } from 'react'
import { ArrowRight, ArrowUpRight, Copy, Check } from 'lucide-react'
import { ScholarSeal } from '@/components/ui/scholar-seal'
import { SectionHeader } from '@/components/ui/section-header'
import { MagneticButton } from '@/components/ui/magnetic-button'
import { preloadMaintainerAssets } from '@/lib/preload'
import { COMMUNITY_INFO } from '@/data/community-data'
import { useI18n } from '@/i18n'
import { useUIStore } from '@/store/use-ui-store'

interface CollaborationSectionProps {
  onOpenMaintainer?: () => void
}

export function CollaborationSection({ onOpenMaintainer }: CollaborationSectionProps) {
  const [copiedWechat, setCopiedWechat] = useState(false)
  const { t } = useI18n()
  const openMaintainerModal = useUIStore((s) => s.openMaintainerModal)

  const handleOpenMaintainer = () => {
    if (onOpenMaintainer) {
      onOpenMaintainer()
    } else {
      openMaintainerModal()
    }
  }

  const handleCopyWechat = () => {
    navigator.clipboard.writeText(COMMUNITY_INFO.maintainerContact.wechat)
    setCopiedWechat(true)
    setTimeout(() => setCopiedWechat(false), 2000)
  }

  return (
    <section id="collaboration" className="relative py-24 sm:py-32 bg-[var(--bg)]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeader
          indexLabel="§ 05"
          sealText={t.collaboration.sealText}
          sealSubtext={t.collaboration.sealSubtext}
          subtitle={t.collaboration.subtitle}
          title={t.collaboration.title}
          description={t.collaboration.desc}
        />

        {/* 双栏单线分割（无卡片） */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-b border-[var(--line)] md:divide-x md:divide-[var(--line)]">
          {/* 左栏：GitHub */}
          <div className="py-10 md:pr-12 border-b md:border-b-0 border-[var(--line)] flex flex-col justify-between gap-10">
            <div>
              <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--ink-muted)] mb-6">
                01 / {t.collaboration.githubCard.tag}
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[var(--ink)] mb-3">
                {t.collaboration.githubCard.title}
              </h3>

              <p className="font-sans text-sm text-[var(--ink-body)] leading-relaxed mb-8 max-w-md">
                {t.collaboration.githubCard.desc}
              </p>

              <ul className="space-y-2.5 text-xs sm:text-sm text-[var(--ink-body)] font-serif">
                <li className="flex items-start gap-3">
                  <span className="font-mono text-[10px] text-[var(--ink-faint)] mt-1">—</span>
                  <span>{t.collaboration.githubCard.point1}</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-mono text-[10px] text-[var(--ink-faint)] mt-1">—</span>
                  <span>{t.collaboration.githubCard.point2}</span>
                </li>
              </ul>
            </div>

            <div>
              <a
                href="https://github.com/gewu-academy"
                target="_blank"
                rel="noreferrer"
                className="btn-wipe inline-flex items-center justify-center gap-2.5 px-7 py-3.5 border border-[var(--line-strong)] text-xs sm:text-sm font-serif font-medium text-[var(--ink)] rounded-none"
              >
                <span>{t.collaboration.githubCard.btn}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* 右栏：山长拜帖 */}
          <div className="py-10 md:pl-12 flex flex-col justify-between gap-10">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--accent-seal)]">
                  02 / MAINTAINER
                </span>
                <ScholarSeal
                  text={t.collaboration.maintainerCard.sealText}
                  subtext={t.collaboration.maintainerCard.sealSubtext}
                  size="sm"
                  variant="cinnabar"
                />
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[var(--ink)] mb-3">
                {t.collaboration.maintainerCard.title}
              </h3>

              <p className="font-sans text-sm text-[var(--ink-body)] leading-relaxed mb-8 max-w-md">
                {t.collaboration.maintainerCard.desc}
              </p>

              {/* 极简微信单线复制条 */}
              <div className="border-y border-[var(--line)] py-3.5 flex items-center justify-between gap-4">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[var(--ink-muted)]">
                    WECHAT
                  </span>
                  <span className="font-mono text-sm font-semibold text-[var(--ink)]">
                    {COMMUNITY_INFO.maintainerContact.wechat}
                  </span>
                  <span className="font-serif text-[11px] text-[var(--ink-muted)]">
                    ({COMMUNITY_INFO.maintainerContact.region})
                  </span>
                </div>

                <button
                  onClick={handleCopyWechat}
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wider text-[var(--ink)] hover:text-[var(--accent-seal)] transition-colors cursor-pointer"
                >
                  {copiedWechat ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[var(--accent-seal)]" />
                      <span className="text-[var(--accent-seal)]">
                        {t.collaboration.maintainerCard.copiedBtn}
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{t.collaboration.maintainerCard.copyBtn}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div>
              <MagneticButton
                variant="primary"
                size="lg"
                onClick={handleOpenMaintainer}
                onMouseEnter={preloadMaintainerAssets}
                onTouchStart={preloadMaintainerAssets}
              >
                <span>{t.collaboration.maintainerCard.viewQrBtn}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
              </MagneticButton>
            </div>
          </div>
        </div>

        {/* 技术圆桌单行脚注 */}
        <div className="py-5 border-b border-[var(--line)] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-4">
            <span className="font-serif font-bold text-[var(--ink)]">
              {t.collaboration.weeklySync.title}
            </span>
            <span className="font-sans text-[var(--ink-muted)]">
              {t.collaboration.weeklySync.desc}
            </span>
          </div>
          <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--accent-seal)] shrink-0">
            {t.collaboration.weeklySync.tag}
          </span>
        </div>
      </div>
    </section>
  )
}
