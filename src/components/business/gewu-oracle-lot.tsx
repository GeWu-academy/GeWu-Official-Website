import { useState, useRef } from 'react'
import { RefreshCw, Check, Copy } from 'lucide-react'
import { ScholarSeal } from '@/components/ui/scholar-seal'
import { useI18n } from '@/i18n'
import { animateOracleCast } from '@/animation'

/**
 * 极简印本风格灵签（锐利细线框 · 无圆角无阴影无渐变）
 */
export function GewuOracleLot() {
  const { t } = useI18n()
  const lots = t.oracle.lots
  const [currentLotIndex, setCurrentLotIndex] = useState(0)
  const [isCasting, setIsCasting] = useState(false)
  const [copied, setCopied] = useState(false)

  const cardRef = useRef<HTMLDivElement>(null)
  const sealRef = useRef<HTMLDivElement>(null)

  const lot = lots[currentLotIndex] || lots[0]

  const handleCastLot = () => {
    if (isCasting || !cardRef.current) return
    setIsCasting(true)

    animateOracleCast(cardRef.current, sealRef.current, () => {
      let nextIndex = Math.floor(Math.random() * lots.length)
      if (nextIndex === currentLotIndex) {
        nextIndex = (currentLotIndex + 1) % lots.length
      }
      setCurrentLotIndex(nextIndex)
    }).eventCallback('onComplete', () => {
      setIsCasting(false)
    })
  }

  const handleCopyMotto = () => {
    const text = `【${t.nav.title}·${lot.tier}】「${lot.motto}」—— ${lot.principle} (${t.oracle.dosLabel}: ${lot.dos} / ${t.oracle.dontsLabel}: ${lot.donts})`
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <div className="w-full max-w-3xl">
      <div
        ref={cardRef}
        className="relative border border-[var(--line-strong)] bg-[var(--bg)] p-7 sm:p-12 rounded-none"
      >
        {/* 顶栏：印章与摇签按钮 */}
        <div className="flex items-center justify-between pb-6 border-b border-[var(--line)] mb-8">
          <div className="flex items-center gap-3.5">
            <div ref={sealRef}>
              <ScholarSeal
                text={t.oracle.sealText}
                subtext={t.oracle.sealSubtext}
                size="md"
                variant="cinnabar"
              />
            </div>
            <div>
              <div className="flex items-center gap-3">
                <h3 className="font-serif font-bold text-base sm:text-lg text-[var(--ink)] tracking-wide">
                  {t.oracle.cardTitle}
                </h3>
                <span className="font-mono text-[10px] tracking-[0.18em] text-[var(--accent-seal)] border border-[var(--accent-seal)]/50 px-1.5 py-0.5">
                  {lot.tier}
                </span>
              </div>
              <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--ink-muted)] mt-0.5">
                {t.oracle.todayMottoTag}
              </p>
            </div>
          </div>

          <button
            onClick={handleCastLot}
            disabled={isCasting}
            className="btn-wipe inline-flex items-center gap-2 px-4 py-2 border border-[var(--line-strong)] font-serif text-xs text-[var(--ink)] cursor-pointer disabled:opacity-40 rounded-none"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isCasting ? 'animate-spin' : ''}`} />
            <span>{isCasting ? t.oracle.redrawingBtn : t.oracle.redrawBtn}</span>
          </button>
        </div>

        {/* 签文主体 */}
        <div
          className={`transition-all duration-300 ${
            isCasting ? 'opacity-20' : 'opacity-100'
          }`}
        >
          <blockquote className="font-serif text-2xl sm:text-4xl font-bold text-[var(--ink)] tracking-tight leading-snug mb-5">
            “{lot.motto}”
          </blockquote>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[var(--ink-muted)] font-serif mb-10 pb-6 border-b border-[var(--line)]">
            <span>{t.oracle.sourcePrefix} {lot.source}</span>
            <span className="font-mono text-[11px] text-[var(--ink)]">
              {t.oracle.disciplinePrefix}{lot.direction}
            </span>
          </div>

          {/* 宜 / 忌 双栏细线分割 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 sm:divide-x sm:divide-[var(--line)] border-b border-[var(--line)] pb-6 mb-6 gap-6 sm:gap-0">
            <div className="sm:pr-8">
              <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--ink)] mb-2">
                {t.oracle.dosLabel}
              </div>
              <p className="font-serif text-sm text-[var(--ink-body)] leading-relaxed">
                {lot.dos}
              </p>
            </div>
            <div className="sm:pl-8">
              <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--accent-seal)] mb-2">
                {t.oracle.dontsLabel}
              </div>
              <p className="font-serif text-sm text-[var(--ink-body)] leading-relaxed">
                {lot.donts}
              </p>
            </div>
          </div>

          {/* 底部收存 */}
          <div className="flex items-center justify-between">
            <button
              onClick={handleCopyMotto}
              className="hairline-link text-xs font-serif text-[var(--ink)] cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[var(--accent-seal)]" />
                  <span className="text-[var(--accent-seal)]">{t.oracle.savedBtn}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 opacity-70" />
                  <span>{t.oracle.saveBtn}</span>
                </>
              )}
            </button>

            <div className="flex items-center gap-2.5 font-serif text-[11px] text-[var(--ink-muted)]">
              <span>{t.oracle.footerQuote}</span>
              <ScholarSeal
                text={t.oracle.footerSealText}
                subtext={t.oracle.footerSealSubtext}
                size="sm"
                variant="outline"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
