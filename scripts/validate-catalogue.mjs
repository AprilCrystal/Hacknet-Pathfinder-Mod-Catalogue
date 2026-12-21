
import fs from 'node:fs'
import { compatibilityError } from './compatibility.mjs'
import { catalogueDependencyError, dependencyIndex } from './dependencies.mjs'

const file = process.argv[2] ?? 'data/mods.json'

const data = JSON.parse(
  fs.readFileSync(file, 'utf8')
)

if (data.schemaVersion !== 1) {
  throw new Error('Unsupported schema version.')
}

if (!Array.isArray(data.mods)) {
  throw new Error('mods must be an array.')
}

const ids = new Set()
if (process.env.DETAIL_BASE) {
  const { validateDetails } = await import('./validate-details.mjs')
  await validateDetails(data, process.env.DETAIL_BASE)
}
const repositories = new Set()


function normalizeRepository(value) {
  let url

  try {
    url = new URL(value)
  } catch {
    throw new Error(`Invalid repository URL: ${value}`)
  }

  if (
    url.protocol !== 'https:' ||
    url.hostname.toLowerCase() !== 'github.com' ||
    url.port ||
    url.username ||
    url.password ||
    url.search ||
    url.hash
  ) {
    throw new Error(
      `Repository must use a clean GitHub HTTPS URL: ${value}`
    )
  }

  const segments = url.pathname
    .split('/')
    .filter(Boolean)

  if (segments.length !== 2) {
    throw new Error(
      `Repository URL must contain exactly owner/repository: ${value}`
    )
  }

  const [owner, repository] = segments
  const cleanRepository = repository.replace(/\.git$/i, '')

  if (
    !/^[A-Za-z0-9](?:[A-Za-z0-9-]{0,37}[A-Za-z0-9])?$/.test(owner) ||
    owner.includes('--') ||
    !/^[A-Za-z0-9._-]{1,100}$/.test(cleanRepository)
  ) {
    throw new Error(`Invalid GitHub repository path: ${value}`)
  }

  return `https://github.com/${owner}/${cleanRepository}`.toLowerCase()
}


for (const [index, mod] of data.mods.entries()) {
  const position = index + 1
  const evidence = compatibilityError(mod)
  if (evidence) throw new Error('Entry '+position+': '+evidence)

  if (ids.has(mod.id)) {
    throw new Error(
      `Duplicate ID "${mod.id}" at entry ${position}.`
    )
  }

  ids.add(mod.id)

  let repository

  try {
    repository = normalizeRepository(mod.repository)
  } catch {
    throw new Error(
      `Invalid repository URL at entry ${position}.`
    )
  }

  if (repositories.has(repository)) {
    throw new Error(
      `Duplicate repository "${mod.repository}".`
    )
  }

  repositories.add(repository)
}

const problem = catalogueDependencyError(data.mods)
if (problem) throw new Error(problem)
const graph = dependencyIndex(data.mods)
for (const id of ids) {
  if (graph.hasCycle(id)) console.warn('Circular dependency involving ' + id)
}
console.log('Catalogue validation passed.')
console.log(`Total entries: ${data.mods.length}`)
console.log(`Unique IDs: ${ids.size}`)
console.log(`Unique repositories: ${repositories.size}`)
