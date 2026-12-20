import { Sun, Moon, Feather } from 'lucide-react'
import { useThemeStore, type Theme } from '@/store/use-theme-store'
import { useI18n } from '@/i18n'

interface ThemeSwitcherProps {
  variant?: 'segmented' | 'compact' | 'drawer' | 'toggle'
  className?: string
}

export function ThemeSwitcher({ variant = 'segmented', className = '' }: ThemeSwitcherProps) {
  const theme = useThemeStore((s) => s.theme)
  const setTheme = useThemeStore((s) => s.setTheme)
  const { t } = useI18n()

  const options: Array<{ id: Theme; label: string; icon: typeof Sun; hint: string }> = [
    { id: 'white', label: t.theme.white, icon: Sun, hint: t.theme.whiteHint },
    { id: 'cream', label: t.theme.cream, icon: Feather, hint: t.theme.creamHint },
    { id: 'dark', label: t.theme.dark, icon: Moon, hint: t.theme.darkHint },
  ]

  if (variant === 'toggle') {
    const activeOpt = options.find((o) => o.id === theme) || options[0]
    const Icon = activeOpt.icon
    const nextThemeMap: Record<Theme, Theme> = {
      white: 'cream',
      cream: 'dark',
      dark: 'white',
    }
    return (
      <button
        type="button"
        onClick={() => setTheme(nextThemeMap[theme])}
        className={`p-1.5 text-[var(--ink)] hover:text-[var(--accent-seal)] transition-colors cursor-pointer ${className}`}
        title={`${activeOpt.label} (${activeOpt.hint})`}
        aria-label={activeOpt.label}
      >
        <Icon className="w-3.5 h-3.5" />
      </button>
    )
  }

  if (variant === 'drawer') {
    return (
      <div className={`flex flex-col gap-2 ${className}`}>
        <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-[var(--ink-muted)]">
          <span>{t.theme.title}</span>
          <span>{theme}</span>
        </div>
        <div className="grid grid-cols-3 border border-[var(--line)] divide-x divide-[var(--line)]">
          {options.map((opt) => {
            const Icon = opt.icon
            const isActive = theme === opt.id
            return (
              <button
                key={opt.id}
                onClick={() => setTheme(opt.id)}
                className={`flex flex-col items-center justify-center py-2.5 text-xs font-serif transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[var(--ink)] text-[var(--bg)] font-medium'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-subtle)]'
                }`}
                title={opt.hint}
              >
                <Icon className="w-3.5 h-3.5 mb-1" />
                <span>{opt.label}</span>
              </button>
            )
          })}
        </div>
      </div>
    )
  }

  // 极简平直图标切换（无圆角胶囊底框）
  return (
    <div
      role="group"
      aria-label={t.theme.title}
      className={`inline-flex items-center gap-1 ${className}`}
    >
      {options.map((opt) => {
        const Icon = opt.icon
        const isActive = theme === opt.id
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => setTheme(opt.id)}
            className={`relative p-1.5 transition-colors cursor-pointer ${
              isActive
                ? 'text-[var(--ink)]'
                : 'text-[var(--ink-faint)] hover:text-[var(--ink)]'
            }`}
            title={`${opt.label} · ${opt.hint}`}
            aria-label={opt.label}
          >
            <Icon className="w-3.5 h-3.5" />
            {isActive && (
              <span className="absolute bottom-0 left-1 right-1 h-px bg-[var(--accent-seal)]" />
            )}
          </button>
        )
      })}
    </div>
  )
}
