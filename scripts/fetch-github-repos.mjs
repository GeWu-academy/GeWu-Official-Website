import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'

const ORG = process.env.GITHUB_ORG || 'GeWu-academy'
const SHOWCASE_TOPIC = (process.env.GITHUB_SHOWCASE_TOPIC || '').trim().toLowerCase()
const OUTPUT_PATH = resolve(process.cwd(), 'public/data/github-repos.json')
const EXCLUDED_REPOS = new Set(['.github'])

function normalizeRepo(repo) {
  return {
    id: repo.name.toLowerCase(),
    name: repo.name,
    fullName: repo.full_name,
    description: repo.description || '',
    htmlUrl: repo.html_url,
    homepage: repo.homepage || '',
    language: repo.language || '',
    topics: Array.isArray(repo.topics) ? repo.topics : [],
    stars: Number(repo.stargazers_count || 0),
    forks: Number(repo.forks_count || 0),
    openIssues: Number(repo.open_issues_count || 0),
    archived: Boolean(repo.archived),
    fork: Boolean(repo.fork),
    pushedAt: repo.pushed_at || '',
    updatedAt: repo.updated_at || '',
  }
}

async function fetchAllOrgRepos() {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'GeWu-Official-Website-Sync',
    'X-GitHub-Api-Version': '2022-11-28',
  }
  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN
  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  const allRepos = []
  let page = 1

  while (page <= 5) {
    const url = `https://api.github.com/orgs/${ORG}/repos?type=public&sort=pushed&per_page=100&page=${page}`
    const response = await fetch(url, { headers })
    if (!response.ok) {
      const body = await response.text().catch(() => '')
      throw new Error(`GitHub API ${response.status}: ${body.slice(0, 200)}`)
    }

    const batch = await response.json()
    if (!Array.isArray(batch) || batch.length === 0) break

    allRepos.push(...batch)
    if (batch.length < 100) break
    page += 1
  }

  return allRepos
}

async function main() {
  try {
    const rawRepos = await fetchAllOrgRepos()
    const filtered = rawRepos
      .filter((repo) => {
        if (!repo || repo.archived || repo.fork || repo.private) return false
        if (EXCLUDED_REPOS.has(repo.name)) return false
        if (SHOWCASE_TOPIC) {
          const topics = (repo.topics || []).map((t) => String(t).toLowerCase())
          return topics.includes(SHOWCASE_TOPIC)
        }
        return true
      })
      .map(normalizeRepo)
      .sort((a, b) => {
        if (b.stars !== a.stars) return b.stars - a.stars
        return (b.pushedAt || '').localeCompare(a.pushedAt || '')
      })

    const payload = {
      org: ORG,
      showcaseTopic: SHOWCASE_TOPIC || null,
      updatedAt: new Date().toISOString(),
      repos: filtered,
    }

    mkdirSync(dirname(OUTPUT_PATH), { recursive: true })
    writeFileSync(OUTPUT_PATH, `${JSON.stringify(payload, null, 2)}\n`, 'utf8')
    console.log(`[fetch-github-repos] Wrote ${filtered.length} repos to ${OUTPUT_PATH}`)
  } catch (error) {
    if (existsSync(OUTPUT_PATH)) {
      console.warn(`[fetch-github-repos] Sync failed, keeping existing snapshot: ${error.message}`)
      return
    }
    console.warn(`[fetch-github-repos] Sync failed with no existing snapshot: ${error.message}`)
    const fallback = {
      org: ORG,
      showcaseTopic: SHOWCASE_TOPIC || null,
      updatedAt: new Date().toISOString(),
      repos: [],
    }
    mkdirSync(dirname(OUTPUT_PATH), { recursive: true })
    writeFileSync(OUTPUT_PATH, `${JSON.stringify(fallback, null, 2)}\n`, 'utf8')
  }
}

main()
