import { useI18n } from '@/i18n'

const ITEMS_ZH = [
  '穷理而格物',
  'CODE SPEAKS LOUDER',
  '知行以致远',
  'AI & MULTI-AGENT',
  '开源协作共建',
  'TYPESCRIPT FULLSTACK',
  '同侪互助内推',
  'GOLANG & RUST SYSTEMS',
  '拒绝浮躁套壳',
  'DESIGN SYSTEM CRAFT',
]

const ITEMS_EN = [
  'SEEK TRUTH IN CODE',
  'AI & MULTI-AGENT',
  'OPEN SOURCE FIRST',
  'TYPESCRIPT FULLSTACK',
  'PEER CODE REVIEW',
  'GOLANG & RUST SYSTEMS',
  'ZERO INFO GAP',
  'DESIGN SYSTEM CRAFT',
  'SHIP PRODUCTION WORK',
  'COMMUNITY REFERRALS',
]

export function KineticMarquee() {
  const { language } = useI18n()
  const items = language === 'en' ? ITEMS_EN : ITEMS_ZH
  const repeated = [...items, ...items]

  return (
    <div
      aria-hidden="true"
      className="relative z-10 w-full overflow-hidden bg-[var(--marquee-bg)] text-[var(--marquee-fg)] border-y border-white/10 py-3.5 select-none"
    >
      {/* 左右渐隐羽化边缘 */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-28"
        style={{
          background:
            'linear-gradient(90deg, var(--marquee-bg) 0%, transparent 100%)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-28"
        style={{
          background:
            'linear-gradient(270deg, var(--marquee-bg) 0%, transparent 100%)',
        }}
      />

      <div className="animate-marquee items-center gap-8">
        {repeated.map((label, idx) => {
          const isCjk = /[\u4e00-\u9fa5]/.test(label)
          return (
            <div key={`${label}-${idx}`} className="flex items-center gap-8 shrink-0">
              <span
                className={
                  isCjk
                    ? 'font-serif text-sm font-semibold tracking-[0.22em] opacity-95'
                    : 'font-mono text-xs font-medium tracking-[0.24em] opacity-75'
                }
              >
                {label}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-seal)] shadow-[0_0_8px_var(--accent-seal-glow)] shrink-0" />
            </div>
          )
        })}
      </div>
    </div>
  )
}
