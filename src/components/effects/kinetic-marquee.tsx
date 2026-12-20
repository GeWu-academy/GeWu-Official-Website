import { useI18n } from '@/i18n'

const ITEMS_ZH = [
  '穷理而格物',
  'CODE SPEAKS',
  '知行以致远',
  'AI & MULTI-AGENT',
  '开源协作共建',
  'TYPESCRIPT FULLSTACK',
  '同侪互助内推',
  'GOLANG & RUST SYSTEMS',
  '拒绝浮躁套壳',
  'DESIGN SYSTEMS',
]

const ITEMS_EN = [
  'SEEK TRUTH IN CODE',
  'AI & MULTI-AGENT',
  'OPEN SOURCE FIRST',
  'TYPESCRIPT FULLSTACK',
  'PEER CODE REVIEW',
  'GOLANG & RUST SYSTEMS',
  'ZERO INFO GAP',
  'DESIGN SYSTEMS',
  'SHIP PRODUCTION WORK',
  'COMMUNITY REFERRALS',
]

/**
 * 纯白极简细线跑马灯带（同底色 · 1px 上下基准线 · 无黑块）
 */
export function KineticMarquee() {
  const { language } = useI18n()
  const items = language === 'en' ? ITEMS_EN : ITEMS_ZH
  const repeated = [...items, ...items]

  return (
    <div
      aria-hidden="true"
      className="relative z-10 w-full overflow-hidden bg-[var(--bg)] text-[var(--ink)] border-y border-[var(--line)] py-3.5 select-none"
    >
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-28"
        style={{
          background: 'linear-gradient(90deg, var(--bg) 0%, transparent 100%)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-28"
        style={{
          background: 'linear-gradient(270deg, var(--bg) 0%, transparent 100%)',
        }}
      />

      <div className="animate-marquee items-center gap-10">
        {repeated.map((label, idx) => {
          const isCjk = /[\u4e00-\u9fa5]/.test(label)
          return (
            <div key={`${label}-${idx}`} className="flex items-center gap-10 shrink-0">
              <span
                className={
                  isCjk
                    ? 'font-serif text-xs sm:text-sm font-medium tracking-[0.24em] text-[var(--ink)]'
                    : 'font-mono text-[11px] font-normal tracking-[0.24em] text-[var(--ink-muted)]'
                }
              >
                {label}
              </span>
              <span className="font-mono text-[10px] text-[var(--ink-faint)]">/</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
