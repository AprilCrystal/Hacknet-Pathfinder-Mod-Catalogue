export function compatibilityError(mod) {
  const rows = mod.compatibilityEvidence
  if (rows === undefined) return ''
  const invalid = 'Invalid compatibility evidence.'
  if (!Array.isArray(rows) || rows.length > 24) return invalid
  const seen = new Set()
  for (const row of rows) {
    if (!row || typeof row !== 'object' || Array.isArray(row) ||
        Object.keys(row).some(key=>!['target','version','url','note'].includes(key)) ||
        !['game','pathfinder'].includes(row.target) || typeof row.version!=='string' ||
        !row.version.trim() || row.version.trim()!==row.version || row.version.length>80) return invalid
    if (row.target==='game' && (!Array.isArray(mod.supportedGameVersions) ||
        !mod.supportedGameVersions.includes(row.version))) return 'Evidence version must be a supported game version.'
    if (row.note===undefined && row.url===undefined) return invalid
    if (row.note!==undefined && (typeof row.note!=='string' || !row.note.trim() || row.note.length>500)) return invalid
    if (row.url!==undefined) {
      if (typeof row.url!=='string' || row.url.length>2048 || !/^https:\/\/[^\s\\/][^\s\\]*$/.test(row.url)) return invalid
      try {
        const url = new URL(row.url)
        if (url.username || url.password || !url.hostname) return invalid
      } catch { return invalid }
    }
    const key = JSON.stringify([row.target,row.version,row.url,row.note])
    if (seen.has(key)) return invalid
    seen.add(key)
  }
  return ''
}
