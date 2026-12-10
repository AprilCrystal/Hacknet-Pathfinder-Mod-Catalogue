
import fs from 'node:fs'

const file = 'data/mods.json'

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
const repositories = new Set()

function normalizeRepository(value) {
  const url = new URL(value)

  if (url.protocol !== 'https:') {
    throw new Error(`Invalid repository protocol: ${value}`)
  }

  url.hostname = url.hostname.toLowerCase()
  url.pathname = url.pathname
    .replace(/\/+$/, '')
    .replace(/\.git$/i, '')

  url.search = ''
  url.hash = ''

  return url.href.toLowerCase()
}

for (const [index, mod] of data.mods.entries()) {
  const position = index + 1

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

console.log('Catalogue validation passed.')
console.log(`Total entries: ${data.mods.length}`)
console.log(`Unique IDs: ${ids.size}`)
console.log(`Unique repositories: ${repositories.size}`)
