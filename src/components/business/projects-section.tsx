import { useEffect, useMemo, useState } from 'react'
import { ArrowUpRight, GitFork, Star } from 'lucide-react'
import { SectionHeader } from '@/components/ui/section-header'
import { Badge } from '@/components/ui/badge'
import { preloadMaintainerAssets } from '@/lib/preload'
import {
  fetchLiveGitHubPayload,
  fetchSnapshotPayload,
  isCacheFresh,
  mergeProjectsWithGitHub,
  readCachedPayload,
  type GitHubRepoSnapshot,
} from '@/lib/github-repos'
import { useI18n } from '@/i18n'
import { useUIStore } from '@/store/use-ui-store'

interface ProjectsSectionProps {
  onOpenMaintainer?: () => void
}

const INITIAL_VISIBLE_COUNT = 8

/**
 * Awwwards 级开源项目索引台账（通栏水平 1px 细线行 · 零卡片）
 */
export function ProjectsSection({ onOpenMaintainer }: ProjectsSectionProps) {
  const { t, language } = useI18n()
  const openMaintainerModal = useUIStore((s) => s.openMaintainerModal)
  const [githubRepos, setGithubRepos] = useState<GitHubRepoSnapshot[]>([])
  const [syncSource, setSyncSource] = useState<'static' | 'snapshot' | 'live'>('static')
  const [showAll, setShowAll] = useState(false)

  useEffect(() => {
    const controller = new AbortController()
    let active = true

    async function syncRepos() {
      const cached = readCachedPayload()
      let showcaseTopic: string | null = cached?.showcaseTopic ?? null

      if (cached && cached.repos.length > 0 && active) {
        setGithubRepos(cached.repos)
        setSyncSource('live')
      }

      const snapshot = await fetchSnapshotPayload(controller.signal)
      if (!active) return
      if (snapshot && snapshot.repos.length > 0) {
        showcaseTopic = snapshot.showcaseTopic
        if (!cached || Date.parse(snapshot.updatedAt) > Date.parse(cached.updatedAt)) {
          setGithubRepos(snapshot.repos)
          setSyncSource('snapshot')
        }
      }

      if (!isCacheFresh(cached)) {
        const live = await fetchLiveGitHubPayload(showcaseTopic, controller.signal)
        if (active && live && live.repos.length > 0) {
          setGithubRepos(live.repos)
          setSyncSource('live')
        }
      }
    }

    syncRepos()
    return () => {
      active = false
      controller.abort()
    }
  }, [])

  const projects = useMemo(
    () => mergeProjectsWithGitHub(t.projects.projects, githubRepos, language),
    [t.projects.projects, githubRepos, language]
  )

  const visibleProjects = showAll ? projects : projects.slice(0, INITIAL_VISIBLE_COUNT)
  const hasMore = projects.length > INITIAL_VISIBLE_COUNT

  const handleOpenMaintainer = () => {
    if (onOpenMaintainer) {
      onOpenMaintainer()
    } else {
      openMaintainerModal()
    }
  }

  return (
    <section id="projects" className="relative py-24 sm:py-32 bg-[var(--bg)]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeader
          indexLabel="§ 03"
          sealText={t.projects.sealText}
          sealSubtext={t.projects.sealSubtext}
          subtitle={t.projects.subtitle}
          title={t.projects.title}
          description={t.projects.desc}
          action={
            <a
              href="https://github.com/gewu-academy"
              target="_blank"
              rel="noreferrer"
              className="hairline-link font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink)]"
            >
              <span>{t.projects.browseGithub}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          }
        />

        {/* 索引表头 */}
        <div className="hidden md:grid grid-cols-12 gap-4 pb-3 border-b border-[var(--line-strong)] font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--ink-muted)]">
          <span className="col-span-1">NO.</span>
          <span className="col-span-4 flex items-center gap-2">
            <span>PROJECT</span>
            {syncSource !== 'static' && (
              <span className="inline-flex items-center gap-1 text-[9px] tracking-[0.12em] text-[var(--accent-seal)]">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-seal)]" />
                {syncSource === 'live' ? 'LIVE' : 'SYNCED'}
              </span>
            )}
          </span>
          <span className="col-span-2">DISCIPLINE</span>
          <span className="col-span-3">STACK</span>
          <span className="col-span-2 text-right">ACTION</span>
        </div>

        {/* 极简项目索引行 */}
        <div className="divide-y divide-[var(--line)] border-b border-[var(--line)]">
          {visibleProjects.map((proj, idx) => (
            <div
              key={proj.id}
              className="group relative grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-4 py-8 md:py-9 items-start md:items-center transition-colors duration-300 hover:bg-[var(--surface-subtle)] md:-mx-4 md:px-4"
            >
              {/* 序号 */}
              <div className="md:col-span-1 font-mono text-xs text-[var(--ink-muted)] group-hover:text-[var(--accent-seal)] transition-colors">
                {String(idx + 1).padStart(2, '0')}
              </div>

              {/* 标题与一句话说明 */}
              <div className="md:col-span-4 space-y-1.5">
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[var(--ink)] tracking-tight">
                  {proj.title}
                </h3>
                <p className="font-serif text-xs sm:text-sm text-[var(--ink-muted)]">
                  {proj.tagline}
                </p>
              </div>

              {/* 分类与状态 */}
              <div className="md:col-span-2 flex flex-wrap md:flex-col items-start gap-2">
                <Badge variant="outline">{proj.category}</Badge>
                <div className="flex items-center gap-3 font-mono text-[10px] tracking-wider text-[var(--ink-muted)]">
                  <span>{proj.status}</span>
                  {typeof proj.stars === 'number' && (
                    <span className="inline-flex items-center gap-1">
                      <Star className="w-3 h-3" />
                      {proj.stars}
                    </span>
                  )}
                  {typeof proj.forks === 'number' && proj.forks > 0 && (
                    <span className="inline-flex items-center gap-1">
                      <GitFork className="w-3 h-3" />
                      {proj.forks}
                    </span>
                  )}
                </div>
              </div>

              {/* 技术栈 */}
              <div className="md:col-span-3 font-mono text-[11px] text-[var(--ink-body)] leading-relaxed">
                {proj.techs.slice(0, 4).join(' / ')}
              </div>

              {/* 操作链接 */}
              <div className="md:col-span-2 flex md:justify-end items-center gap-4">
                {proj.repoUrl && (
                  <a
                    href={proj.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="hairline-link font-serif text-xs font-medium text-[var(--ink)]"
                  >
                    <span>{t.projects.viewCode || '访问项目'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                )}
                <button
                  onClick={handleOpenMaintainer}
                  onMouseEnter={preloadMaintainerAssets}
                  onTouchStart={preloadMaintainerAssets}
                  className="text-xs font-serif text-[var(--ink-muted)] hover:text-[var(--accent-seal)] transition-colors cursor-pointer"
                >
                  {t.projects.claimIssue}
                </button>
              </div>
            </div>
          ))}
        </div>

        {hasMore && (
          <div className="pt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="hairline-link font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
            >
              <span>
                {showAll
                  ? language === 'zh'
                    ? '收起部分仓库'
                    : 'Show Fewer Repositories'
                  : language === 'zh'
                    ? `展开全部 ${projects.length} 个仓库`
                    : `Show All ${projects.length} Repositories`}
              </span>
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
