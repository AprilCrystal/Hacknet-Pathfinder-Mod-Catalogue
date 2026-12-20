import { execFileSync } from 'node:child_process'
import { parseProposal } from './detail-format.mjs'

const git = (...args) => execFileSync('git',args,{encoding:'utf8',maxBuffer:4*1024*1024})

export async function validateDetails(catalogue, base) {
  if (!/^[0-9a-f]{40}$/.test(base)) throw new Error('Invalid base commit')
  const paths = git('diff','--no-renames','--name-only','-z',base,'HEAD').split('\0').filter(Boolean)
  if (!paths.some(path => path.startsWith('proposals/details/'))) return
  if (paths.length !== 1) throw new Error('Detail PR must add exactly one file')
  const path = paths[0]
  if (!git('ls-tree','HEAD','--',path).startsWith('100644 blob ') || git('ls-tree',base,'--',path)) {
    throw new Error('Use a new regular JSON file')
  }
  const text = git('show','HEAD:' + path)
  if (Buffer.byteLength(text) > 131072) throw new Error('Proposal too large')
  const proposal = parseProposal(path, JSON.parse(text))
  if (!catalogue.mods.some(mod => mod.id === proposal.modId)) throw new Error('Unknown mod')
  const response = await fetch('https://rtsp-aprilcrystal.com/api/details?id=' + proposal.modId, {
    redirect:'error', signal:AbortSignal.timeout(30000)
  })
  if (!response.ok) throw new Error('Could not check the published version')
  const {detail} = await response.json()
  if (proposal.baseVersion !== detail.version || proposal.body === detail.body) throw new Error('Stale or unchanged proposal')
  console.log('Valid mod detail proposal')
}
