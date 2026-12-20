import { useState, useRef } from 'react'
import { RefreshCw, Check, Copy } from 'lucide-react'
import { ScholarSeal } from '@/components/ui/scholar-seal'
import { useI18n } from '@/i18n'
import { animateOracleCast } from '@/animation'

/**
 * 极简无框签文行（去大卡片外框，仅用上下 1px 水平细线界定）
 */
export function GewuOracleLot() {
  const { t } = useI18n()
  const lots = t.oracle.lots
  const [currentLotIndex, setCurrentLotIndex] = useState(0)
  const [isCasting, setIsCasting] = useState(false)
  const [copied, setCopied] = useState(false)

  const contentRef = useRef<HTMLDivElement>(null)
  const sealRef = useRef<HTMLDivElement>(null)

  const lot = lots[currentLotIndex] || lots[0]

  const handleCastLot = () => {
    if (isCasting || !contentRef.current) return
    setIsCasting(true)

    animateOracleCast(contentRef.current, sealRef.current, () => {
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
    <div ref={contentRef} className="w-full border-y border-[var(--line)] py-4 sm:py-5">
      {/* 顶行：状态与操作 */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <div className="flex items-center gap-2.5">
          <div ref={sealRef}>
            <ScholarSeal
              text={t.oracle.sealText}
              subtext={t.oracle.sealSubtext}
              size="sm"
              variant="cinnabar"
            />
          </div>
          <span className="font-mono text-[10px] tracking-[0.16em] text-[var(--accent-seal)]">
            {lot.tier}
          </span>
          <span className="text-[var(--ink-faint)]">/</span>
          <span className="font-mono text-[10px] tracking-[0.14em] text-[var(--ink-muted)] uppercase">
            {t.oracle.todayMottoTag}
          </span>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={handleCopyMotto}
            className="hairline-link text-[11px] font-serif text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3 h-3 text-[var(--accent-seal)]" />
                <span className="text-[var(--accent-seal)]">{t.oracle.savedBtn}</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3" />
                <span>{t.oracle.saveBtn}</span>
              </>
            )}
          </button>

          <button
            onClick={handleCastLot}
            disabled={isCasting}
            className="hairline-link text-[11px] font-serif font-medium text-[var(--ink)] cursor-pointer disabled:opacity-40"
          >
            <RefreshCw className={`w-3 h-3 ${isCasting ? 'animate-spin' : ''}`} />
            <span>{isCasting ? t.oracle.redrawingBtn : t.oracle.redrawBtn}</span>
          </button>
        </div>
      </div>

      {/* 签文金句 */}
      <div
        className={`transition-opacity duration-300 ${
          isCasting ? 'opacity-20' : 'opacity-100'
        }`}
      >
        <div className="flex flex-col lg:flex-row lg:items-baseline justify-between gap-2 mb-3.5">
          <blockquote className="font-serif text-lg sm:text-xl lg:text-2xl font-bold text-[var(--ink)] tracking-tight leading-snug">
            “{lot.motto}”
          </blockquote>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[11px] text-[var(--ink-muted)] font-serif shrink-0">
            <span>{t.oracle.sourcePrefix} {lot.source}</span>
            <span className="font-mono text-[10px] text-[var(--ink)]">
              {t.oracle.disciplinePrefix}{lot.direction}
            </span>
          </div>
        </div>

        {/* 宜 / 忌 紧凑双栏 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 sm:divide-x sm:divide-[var(--line)] border-t border-[var(--line)] pt-3 gap-2.5 sm:gap-0">
          <div className="sm:pr-5 flex items-baseline gap-2.5">
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--ink)] shrink-0">
              {t.oracle.dosLabel}
            </span>
            <p className="font-serif text-xs text-[var(--ink-body)] leading-relaxed">
              {lot.dos}
            </p>
          </div>

          <div className="sm:pl-5 flex items-baseline gap-2.5">
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--accent-seal)] shrink-0">
              {t.oracle.dontsLabel}
            </span>
            <p className="font-serif text-xs text-[var(--ink-body)] leading-relaxed">
              {lot.donts}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
