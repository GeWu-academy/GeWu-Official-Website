import { Feather, Compass } from 'lucide-react'
import { GithubIcon } from '@/components/icons/github-icon'
import { preloadMaintainerAssets } from '@/lib/preload'
import { useI18n } from '@/i18n'
import { useUIStore } from '@/store/use-ui-store'

interface MobileDockProps {
  onOpenMaintainer?: () => void
  onExploreDirections?: () => void
}

export function MobileDock({ onOpenMaintainer, onExploreDirections }: MobileDockProps) {
  const { t } = useI18n()
  const openMaintainerModal = useUIStore((s) => s.openMaintainerModal)

  const handleOpenMaintainer = () => {
    if (onOpenMaintainer) {
      onOpenMaintainer()
    } else {
      openMaintainerModal()
    }
  }

  const handleExploreDirections = () => {
    if (onExploreDirections) {
      onExploreDirections()
    } else {
      const el = document.getElementById('tech-directions')
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  return (
    <div className="fixed bottom-3 inset-x-3 z-40 sm:hidden">
      <div className="bg-[var(--dock-bg)] backdrop-blur-md border border-[var(--line-strong)] px-2 py-1.5 flex items-center justify-between gap-2">
        <button
          onClick={handleExploreDirections}
          className="flex-1 flex items-center justify-center gap-1.5 py-1.5 px-2.5 bg-transparent hover:bg-[var(--surface-hover)] text-[11px] font-serif text-[var(--ink-body)] border border-[var(--line)] cursor-pointer"
        >
          <Compass className="w-3.5 h-3.5 opacity-60" />
          <span>{t.mobileDock.directions}</span>
        </button>

        <button
          onClick={handleOpenMaintainer}
          onTouchStart={preloadMaintainerAssets}
          className="flex-1 flex items-center justify-center gap-1.5 py-1.5 px-2.5 bg-[var(--ink)] text-[var(--bg)] text-[11px] font-serif font-medium hover:bg-[var(--accent-seal)] transition-colors cursor-pointer"
        >
          <Feather className="w-3.5 h-3.5 opacity-95" />
          <span>{t.mobileDock.maintainer}</span>
        </button>

        <a
          href="https://github.com/gewu-academy"
          target="_blank"
          rel="noreferrer"
          className="p-1.5 bg-transparent hover:bg-[var(--surface-hover)] text-[var(--ink-body)] border border-[var(--line)]"
          aria-label="GitHub"
        >
          <GithubIcon className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  )
}
