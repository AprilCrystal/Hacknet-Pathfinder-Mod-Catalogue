// Kept identical in WEB/worker and the Catalogue validation scripts.
export function parseProposal(path, value) {
  const match = /^proposals\/details\/([a-z0-9][a-z0-9-]*)\/([a-z0-9][a-z0-9-]{0,79})\.json$/.exec(path)
  if (!match || !value || Object.keys(value).sort().join(',') !== 'baseVersion,body,modId' ||
      value.modId !== match[1] || !Number.isSafeInteger(value.baseVersion) || value.baseVersion < 0 ||
      typeof value.body !== 'string' || value.body.length > 20000 || value.body.includes('\0') ||
      /<\s*\/?\s*(script|iframe|object|embed|style|svg|form|link|meta)\b|\]\(\s*(javascript|data|vbscript):/i.test(value.body)) {
    throw new Error('Invalid detail proposal. Check path, modId, baseVersion and safe Markdown (max 20,000 characters).')
  }
  return { ...value, body: value.body.trim(), proposalId: match[2] }
}
