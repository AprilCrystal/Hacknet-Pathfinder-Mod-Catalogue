// Schema v1: missing dependencies are unknown, not evidence of independence.
export function dependencyError(mod, ids) {
  if (mod.dependencies === undefined) return ''
  if (!Array.isArray(mod.dependencies)) return 'Invalid dependencies.'
  const seen = new Set()
  for (const item of mod.dependencies) {
    if (!item || typeof item !== 'object' || Array.isArray(item)) return 'Invalid dependencies.'
    const fields = Object.keys(item).sort().join(',')
    let key
    if (fields === 'id' && typeof item.id === 'string' && /^[a-z0-9][a-z0-9-]*$/.test(item.id)) {
      if (item.id === mod.id) return 'Self dependency: ' + mod.id
      if (ids && !ids.has(item.id)) return 'Missing dependency: ' + mod.id + ' → ' + item.id
      key = item.id
    } else if (fields === 'name,url' && typeof item.name === 'string' && item.name.trim() &&
               item.name.length <= 120 && typeof item.url === 'string' && /^https:\/\/[^\s\\]+$/.test(item.url)) {
      let url
      try { url = new URL(item.url) } catch { return 'Invalid dependencies.' }
      if (url.username || url.password) return 'Invalid dependencies.'
      key = url.href.replace(/\/$/, '')
    } else return 'Invalid dependencies.'
    if (seen.has(key)) return 'Duplicate dependency.'
    seen.add(key)
  }
  return ''
}

export function catalogueDependencyError(mods) {
  const ids = new Set(mods.map(mod => mod.id))
  for (const mod of mods) {
    const error = dependencyError(mod, ids)
    if (error) return error
  }
  return ''
}

export function dependencyIndex(mods) {
  const byId = new Map(mods.map(mod => [mod.id, mod]))
  const reverse = new Map(mods.map(mod => [mod.id, []]))
  for (const mod of mods) {
    for (const dep of mod.dependencies ?? []) reverse.get(dep.id)?.push(mod)
  }
  function hasCycle(id) {
    const seen = new Set()
    const stack = [id]
    while (stack.length) {
      const next = stack.pop()
      if (seen.has(next)) continue
      seen.add(next)
      for (const dep of byId.get(next)?.dependencies ?? []) {
        if (dep.id === id) return true
        if (dep.id && !seen.has(dep.id)) stack.push(dep.id)
      }
    }
    return false
  }
  return { byId, reverse, hasCycle }
}
