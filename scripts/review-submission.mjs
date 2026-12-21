import { createHmac, timingSafeEqual } from 'node:crypto'
import { verifiedIdentity, moderate } from './identity.mjs'
import { execFileSync } from 'node:child_process'
import { appendFileSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { setTimeout as wait } from 'node:timers/promises'

const source = 'AprilCrystal/Hacknet-Pathfinder-Mod-Catalogue'
const destination = 'AprilCrystal/WEB'
const path = 'data/mods.json'

async function github(route, token, method = 'GET', payload) {
  if (!token) throw new Error('A required GitHub credential is missing.')
  const response = await fetch(`https://api.github.com${route}`, {
    method,
    redirect: 'error',
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/vnd.github+json',
      'Content-Type': 'application/json',
      'X-GitHub-Api-Version': '2022-11-28'
    },
    body: payload === undefined ? undefined : JSON.stringify(payload)
  })
  if (!response.ok) throw new Error(`GitHub request failed with HTTP ${response.status}.`)
  return response.json()
}

export function reviewLane(pr, secret) {
  if (secret?.length < 32 || !secret || pr.state !== 'open' || pr.draft ||
      pr.base?.ref !== 'main' || pr.base?.repo?.full_name !== source ||
      pr.head?.repo?.full_name !== source || !/^[a-f0-9]{40}$/.test(pr.head?.sha ?? '')) return null
  const lane = pr.head.ref?.match(/^catalogue\/(public|trusted)-(create|edit|batch)-\d+-[a-f0-9]{8}$/)?.[1]
  const signed = verifiedIdentity(pr,secret)
  if (signed && signed.review === lane) return lane
  // Old signatures have no bound PR number or verifiable current Key.
  if (lane !== 'public') return null
  const marker = pr.body?.match(/<!-- rtsp-review-v1:([a-f0-9]{64}) -->/g)
  if (!lane || marker?.length !== 1) return null
  const supplied = Buffer.from(marker[0].slice('<!-- rtsp-review-v1:'.length, -4), 'hex')
  const expected = createHmac('sha256', secret)
    .update(JSON.stringify(['rtsp-catalogue-review-v1', source, 'main', pr.head.ref, pr.head.sha, lane]))
    .digest()
  return supplied.length === expected.length && timingSafeEqual(supplied, expected) ? lane : null
}

function decode(file) {
  if (file.type !== 'file' || file.encoding !== 'base64') throw new Error('Catalogue file could not be read.')
  return Buffer.from(file.content, 'base64').toString('utf8')
}

function validate(text) {
  const file = join(mkdtempSync(join(tmpdir(), 'rtsp-catalogue-')), 'mods.json')
  writeFileSync(file, text)
  execFileSync('npx', ['--yes', 'ajv-cli@5', 'validate', '-s', 'schema/mods.schema.json', '-d', file], { stdio: 'inherit' })
  execFileSync(process.execPath, ['scripts/validate-catalogue.mjs', file], { stdio: 'inherit' })
}

export function catalogueDiff(current, candidate) {
  const previous = new Map(current.mods.map(entry => [entry.id, entry]))
  const next = new Map(candidate.mods.map(entry => [entry.id, entry]))
  return {
    changes: candidate.mods.flatMap(entry => {
      const before = previous.get(entry.id)
      if (before && Object.keys(entry).length===Object.keys(before).length &&
          Object.keys(entry).every(field => JSON.stringify(entry[field]) === JSON.stringify(before[field]))) return []
      return [before ? { action: 'edit', before, after: entry } : { action: 'create', after: entry }]
    }),
    deletions: current.mods.filter(entry => !next.has(entry.id)).length
  }
}

async function waitForValidation(prPath, head, token) {
  const checks = sha => github(
    `/repos/${source}/commits/${sha}/check-runs?check_name=Validate%20Catalogue%20Data&filter=latest`, token
  )
  for (let attempt = 0; attempt < 24; attempt++) {
    const latest = await github(prPath, token)
    if (latest.head.sha !== head) throw new Error('The PR changed during review.')
    const mergeCommit = latest.merge_commit_sha
    const results = await Promise.all([
      checks(head),
      ...(/^[a-f0-9]{40}$/.test(mergeCommit ?? '') && mergeCommit !== head ? [checks(mergeCommit)] : [])
    ])
    const check = results.reverse().flatMap(result => result.check_runs).find(run => run.app?.slug === 'github-actions')
    if (check?.status === 'completed') {
      if (check.conclusion === 'success') return
      throw new Error('The existing catalogue validation check did not pass.')
    }
    if (attempt < 23) await wait(5000)
  }
  throw new Error('Timed out waiting for the catalogue validation check. Retry the review after it finishes.')
}

async function reviewSubmission() {
  const event = JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH, 'utf8'))
  const token = process.env.GITHUB_TOKEN
  const run = event.workflow_run
  let number = Number(event.inputs?.pull_request)
  if (run) {
    if (run.event !== 'pull_request' || run.conclusion !== 'success' ||
        run.head_repository?.full_name !== source || !/^[a-f0-9]{40}$/.test(run.head_sha ?? '') ||
        !/^catalogue\/(public|trusted)-(create|edit|batch)-\d+-[a-f0-9]{8}$/.test(run.head_branch ?? '')) return

    const query = new URLSearchParams({ state: 'open', head: `AprilCrystal:${run.head_branch}`, base: 'main' })
    const matching = await github(`/repos/${source}/pulls?${query}`, token)
    if (matching.length !== 1) return
    number = matching[0].number
  }
  if (!Number.isSafeInteger(number) || number < 1) throw new Error('A valid PR number is required.')
  const prPath = `/repos/${source}/pulls/${number}`
  const pr = await github(prPath, token)
  if (run && (pr.head?.sha !== run.head_sha || pr.head?.ref !== run.head_branch)) return
  const lane = reviewLane(pr, process.env.CATALOGUE_REVIEW_SECRET)
  if (!lane) {
    console.log('PR is outside the automatic catalogue review flow.')
    return
  }
  const files = await github(`${prPath}/files?per_page=2`, token)
  if (files.length !== 1 || files[0].filename !== path || files[0].status !== 'modified') {
    throw new Error('Automatic review is limited to catalogue JSON changes.')
  }
  const readSource = ref => github(`/repos/${source}/contents/${path}?ref=${ref}`, token)
  const parent = await github(`/repos/${source}/git/commits/${pr.head.sha}`, token)
  if (parent.parents?.length !== 1) throw new Error('Expected a single catalogue commit.')
  const [candidate, baseline, current] = await Promise.all([
    readSource(pr.head.sha), readSource(parent.parents[0].sha), readSource('main')
  ])
  if (baseline.sha !== current.sha) throw new Error('The catalogue changed since submission. Recreate the draft against the latest catalogue.')
  const text = decode(candidate)
  validate(text)
  const diff = catalogueDiff(JSON.parse(decode(current)), JSON.parse(text))
  if (diff.changes.length + diff.deletions > 50 || (!diff.changes.length && !diff.deletions)) {
    throw new Error('The catalogue diff is empty or exceeds the batch limit.')
  }
  if (lane === 'public' && diff.deletions) throw new Error('Public submissions cannot delete catalogue entries.')
  if (!run) await waitForValidation(prPath, pr.head.sha, token)
  if ((await readSource('main')).sha !== current.sha) throw new Error('The catalogue changed during review.')
  if (lane === 'public') {
    console.log('Catalogue checks passed. Awaiting maintainer merge.')
    return
  }
  await moderate(pr,diff,process.env.CATALOGUE_REVIEW_SECRET)
  const latest = await github(prPath,token)
  if (latest.head.sha !== pr.head.sha || reviewLane(latest,process.env.CATALOGUE_REVIEW_SECRET)!=='trusted' ||
      (await readSource('main')).sha !== current.sha) throw new Error('Review is stale. Restart validation.')
  const merge = await github(`${prPath}/merge`, token, 'PUT', { sha: pr.head.sha, merge_method: 'merge' })
  if (!merge.merged) throw new Error('GitHub did not merge the reviewed commit.')
  appendFileSync(process.env.GITHUB_OUTPUT, 'merged=true\n')
  if (diff.deletions) {
    appendFileSync(process.env.GITHUB_OUTPUT, `deletion_base=${current.sha}\ndeletion_result=${candidate.sha}\n`)
  }
}

async function syncMain() {
  const approved = await github(`/repos/${source}/contents/${path}?ref=main`, process.env.GITHUB_TOKEN)
  const text = decode(approved)
  validate(text)
  const target = `/repos/${destination}/contents/docs/data/mods.json`
  const token = process.env.MAIN_CATALOGUE_SYNC_TOKEN
  const current = await github(`${target}?ref=main`, token)
  const currentText = decode(current)
  if (currentText === text) return
  if (catalogueDiff(JSON.parse(currentText), JSON.parse(text)).deletions &&
      (current.sha !== process.env.APPROVED_DELETION_BASE || approved.sha !== process.env.APPROVED_DELETION_RESULT)) {
    throw new Error('Sync would delete entries on the main repository without a matching trusted review.')
  }
  await github(target, token, 'PUT', {
    message: 'Sync reviewed mod catalogue',
    content: Buffer.from(text).toString('base64'),
    sha: current.sha,
    branch: 'main'
  })
}

if (process.argv[2] === 'review') await reviewSubmission()
if (process.argv[2] === 'probe') await moderate(null,null,process.env.CATALOGUE_REVIEW_SECRET)
if (process.argv[2] === 'credits') {
  const { syncCredits } = await import('./credits.mjs')
  await syncCredits(github,process.env.GITHUB_TOKEN,process.env.CATALOGUE_REVIEW_SECRET)
}
if (process.argv[2] === 'sync') await syncMain()
if (process.argv[2] === 'details') {
  const { reconcile } = await import('./notify-details.mjs')
  await reconcile(JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH, 'utf8')), github)
}
