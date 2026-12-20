import type { Language, ProjectItem } from '@/i18n/types'

export interface GitHubRepoSnapshot {
  id: string
  name: string
  fullName: string
  description: string
  htmlUrl: string
  homepage: string
  language: string
  topics: string[]
  stars: number
  forks: number
  openIssues: number
  archived: boolean
  fork: boolean
  pushedAt: string
  updatedAt: string
}

export interface GitHubReposPayload {
  org: string
  showcaseTopic: string | null
  updatedAt: string
  repos: GitHubRepoSnapshot[]
}

const ORG = 'GeWu-academy'
const SNAPSHOT_URL = `${import.meta.env.BASE_URL}data/github-repos.json`
const LIVE_API_URL = `https://api.github.com/orgs/${ORG}/repos?type=public&sort=pushed&per_page=100`
const CACHE_KEY = 'gewu_github_repos_cache_v1'
const CACHE_TTL_MS = 15 * 60 * 1000
const EXCLUDED_REPOS = new Set(['.github'])

function normalizeRawRepo(repo: Record<string, unknown>): GitHubRepoSnapshot {
  const name = String(repo.name ?? '')
  return {
    id: name.toLowerCase(),
    name,
    fullName: String(repo.full_name ?? `${ORG}/${name}`),
    description: String(repo.description ?? ''),
    htmlUrl: String(repo.html_url ?? `https://github.com/${ORG}/${name}`),
    homepage: String(repo.homepage ?? ''),
    language: String(repo.language ?? ''),
    topics: Array.isArray(repo.topics) ? repo.topics.map(String) : [],
    stars: Number(repo.stargazers_count ?? 0),
    forks: Number(repo.forks_count ?? 0),
    openIssues: Number(repo.open_issues_count ?? 0),
    archived: Boolean(repo.archived),
    fork: Boolean(repo.fork),
    pushedAt: String(repo.pushed_at ?? ''),
    updatedAt: String(repo.updated_at ?? ''),
  }
}

export function extractRepoNameFromUrl(url?: string): string | null {
  if (!url) return null
  const match = url.match(/github\.com\/[^/]+\/([^/?#]+)/i)
  return match ? match[1].replace(/\.git$/i, '').toLowerCase() : null
}

function inferCategory(repo: GitHubRepoSnapshot): string {
  const haystack = `${repo.name} ${repo.description} ${repo.topics.join(' ')}`.toLowerCase()
  if (/(agent|ai|llm|mcp|skill|rag|prompt)/.test(haystack)) return 'AI & Agent'
  if (/(security|pentest|ctf|awd|audit|src|bug-bounty|sast|taint)/.test(haystack)) return 'Security'
  if (/(design|ui|token|figma|theme)/.test(haystack)) return 'Design System'
  if (/(rust|golang|go\b|engine|mq|cli|gateway|system)/.test(haystack)) return 'Systems'
  return 'Fullstack'
}

function buildTechList(repo: GitHubRepoSnapshot): string[] {
  const techs: string[] = []
  if (repo.language) techs.push(repo.language)
  for (const topic of repo.topics) {
    if (techs.length >= 4) break
    if (!techs.some((t) => t.toLowerCase() === topic.toLowerCase())) {
      techs.push(topic)
    }
  }
  return techs.length > 0 ? techs : ['Open Source']
}

function sortRepos(repos: GitHubRepoSnapshot[]): GitHubRepoSnapshot[] {
  return [...repos].sort((a, b) => {
    if (b.stars !== a.stars) return b.stars - a.stars
    return (b.pushedAt || '').localeCompare(a.pushedAt || '')
  })
}

export function readCachedPayload(): GitHubReposPayload | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as GitHubReposPayload
    if (!parsed?.updatedAt || !Array.isArray(parsed.repos)) return null
    return parsed
  } catch {
    return null
  }
}

export function isCacheFresh(payload: GitHubReposPayload | null): boolean {
  if (!payload?.updatedAt) return false
  const age = Date.now() - Date.parse(payload.updatedAt)
  return Number.isFinite(age) && age >= 0 && age < CACHE_TTL_MS
}

function writeCachedPayload(payload: GitHubReposPayload): void {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(payload))
  } catch {
    // ignore storage quota errors
  }
}

export async function fetchSnapshotPayload(signal?: AbortSignal): Promise<GitHubReposPayload | null> {
  try {
    const res = await fetch(SNAPSHOT_URL, { signal })
    if (!res.ok) return null
    const data = (await res.json()) as GitHubReposPayload
    if (!Array.isArray(data?.repos)) return null
    return data
  } catch {
    return null
  }
}

export async function fetchLiveGitHubPayload(
  showcaseTopic?: string | null,
  signal?: AbortSignal
): Promise<GitHubReposPayload | null> {
  try {
    const res = await fetch(LIVE_API_URL, {
      signal,
      headers: {
        Accept: 'application/vnd.github+json',
      },
    })
    if (!res.ok) return null
    const batch = (await res.json()) as Record<string, unknown>[]
    if (!Array.isArray(batch)) return null

    const topicFilter = (showcaseTopic || '').trim().toLowerCase()
    const repos = sortRepos(
      batch
        .filter((repo) => {
          const name = String(repo.name ?? '')
          if (!name || EXCLUDED_REPOS.has(name)) return false
          if (Boolean(repo.archived) || Boolean(repo.fork) || Boolean(repo.private)) return false
          if (topicFilter) {
            const topics = Array.isArray(repo.topics)
              ? repo.topics.map((t) => String(t).toLowerCase())
              : []
            return topics.includes(topicFilter)
          }
          return true
        })
        .map(normalizeRawRepo)
    )

    const payload: GitHubReposPayload = {
      org: ORG,
      showcaseTopic: topicFilter || null,
      updatedAt: new Date().toISOString(),
      repos,
    }
    writeCachedPayload(payload)
    return payload
  } catch {
    return null
  }
}

export function mergeProjectsWithGitHub(
  curatedProjects: ProjectItem[],
  repos: GitHubRepoSnapshot[],
  language: Language
): ProjectItem[] {
  if (!repos || repos.length === 0) return curatedProjects

  const repoByName = new Map(repos.map((r) => [r.name.toLowerCase(), r]))
  const matchedNames = new Set<string>()

  const enrichedCurated = curatedProjects.map((proj) => {
    const repoKey = extractRepoNameFromUrl(proj.repoUrl)
    const matched = repoKey ? repoByName.get(repoKey) : undefined
    if (!matched) return proj

    matchedNames.add(matched.name.toLowerCase())
    return {
      ...proj,
      repoUrl: matched.htmlUrl,
      stars: matched.stars,
      forks: matched.forks,
      description: proj.description || matched.description,
    }
  })

  const extraRepos = repos
    .filter((repo) => !matchedNames.has(repo.name.toLowerCase()))
    .map((repo): ProjectItem => {
      const fallbackTagline =
        language === 'zh'
          ? `GeWu-academy 开源仓库 · ${repo.language || 'Code'}`
          : `GeWu-academy open source repository · ${repo.language || 'Code'}`
      return {
        id: repo.id,
        title: repo.name,
        tagline: repo.description || fallbackTagline,
        category: inferCategory(repo),
        status: language === 'zh' ? '开源共建' : 'Open Source',
        description: repo.description || fallbackTagline,
        techs: buildTechList(repo),
        repoUrl: repo.htmlUrl,
        stars: repo.stars,
        forks: repo.forks,
        highlights: repo.topics.slice(0, 3),
      }
    })

  return [...enrichedCurated, ...extraRepos]
}
