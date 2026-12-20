import { useI18n, type Language } from '@/i18n'

export interface LanguageSwitcherProps {
  variant?: 'segmented' | 'compact' | 'drawer' | 'button' | 'pill'
  className?: string
  showIcon?: boolean
}

export function LanguageSwitcher({
  variant = 'segmented',
  className = '',
}: LanguageSwitcherProps) {
  const { language, setLanguage, toggleLanguage, t } = useI18n()

  const options: Array<{ code: Language; label: string; shortLabel: string }> = [
    { code: 'zh', label: t.lang.zh || '中文', shortLabel: '中' },
    { code: 'en', label: t.lang.en || 'English', shortLabel: 'EN' },
  ]

  if (variant === 'drawer') {
    return (
      <div className={`flex flex-col gap-2 ${className}`}>
        <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-[var(--ink-muted)]">
          <span>{t.lang.name}</span>
          <span>{language === 'zh' ? 'ZH-CN' : 'EN-US'}</span>
        </div>
        <div className="grid grid-cols-2 border border-[var(--line)] divide-x divide-[var(--line)]">
          {options.map((opt) => {
            const isActive = language === opt.code
            return (
              <button
                key={opt.code}
                type="button"
                onClick={() => setLanguage(opt.code)}
                className={`py-2.5 text-xs font-serif transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[var(--ink)] text-[var(--bg)] font-medium'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-subtle)]'
                }`}
              >
                {opt.label}
              </button>
            )
          })}
        </div>
      </div>
    )
  }

  if (variant === 'compact' || variant === 'button') {
    return (
      <button
        type="button"
        onClick={toggleLanguage}
        className={`px-1.5 py-1 text-[11px] font-mono tracking-wider text-[var(--ink)] hover:text-[var(--accent-seal)] transition-colors cursor-pointer ${className}`}
        title={t.lang.switchTip}
        aria-label={t.lang.switchTip}
      >
        {language === 'zh' ? 'EN' : '中'}
      </button>
    )
  }

  // 极简斜杠分隔语言切换（中 / EN）
  return (
    <div
      role="group"
      aria-label={t.lang.name}
      className={`inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wider ${className}`}
    >
      {options.map((opt, idx) => {
        const isActive = language === opt.code
        return (
          <span key={opt.code} className="inline-flex items-center gap-1.5">
            {idx > 0 && <span className="text-[var(--ink-faint)] select-none">/</span>}
            <button
              type="button"
              onClick={() => setLanguage(opt.code)}
              className={`relative pb-0.5 transition-colors cursor-pointer ${
                isActive
                  ? 'text-[var(--ink)] font-semibold'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
              title={`${t.lang.name}: ${opt.label}`}
            >
              {opt.shortLabel}
              {isActive && (
                <span className="absolute inset-x-0 bottom-0 h-px bg-[var(--ink)]" />
              )}
            </button>
          </span>
        )
      })}
    </div>
  )
}
