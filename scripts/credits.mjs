import { verifiedIdentity } from './identity.mjs'
import { setTimeout as wait } from 'node:timers/promises'

const repo = 'AprilCrystal/Hacknet-Pathfinder-Mod-Catalogue'
const path = '/repos/'+repo+'/contents/contributer.md'
const start = '<!-- merged-pr-credits -->'
const end = '<!-- /merged-pr-credits -->'
// Independently verified against original submission records in #32.
const verifiedLegacy = new Map([
  [10,'cabb8e182574b7dd8a7165ce6d29a00f4a830dfd'],
  [11,'d061dec5708d5f020ec93ab9f262d9745bf5b7ba'],
  [12,'599b469e1dbe1efce5d96e798b4a384fffab2b19']
])

export function renderCredits(text,pulls,secret) {
  if (!secret || secret.length<32) throw new Error('Missing review secret')
  const users = new Map(), pending = [], seen = new Set()
  for (const pr of pulls.filter(p=>p.merged_at).sort((a,b)=>a.number-b.number)) {
    const n = pr.number
    if (!Number.isSafeInteger(n) || n<1 || seen.has(n)) continue
    seen.add(n)
    let user = pr.user
    if (user?.type !== 'User') {
      const identity = verifiedIdentity(pr,secret)?.submittedBy
      user = identity ? {id:identity.githubUserId,login:identity.githubLogin} :
        verifiedLegacy.has(n) && verifiedLegacy.get(n)===pr.merge_commit_sha ? {id:131898905,login:'LDTchara'} : null
    }
    const link = '[#'+n+'](https://github.com/'+repo+'/pull/'+n+')'
    if (!Number.isSafeInteger(user?.id) || user.id<1 || !/^[a-z0-9][a-z0-9-]{0,38}$/i.test(user.login ?? '')) {
      pending.push(link)
      continue
    }
    const row = users.get(user.id) || {links:[]}
    row.login = user.login
    row.links.push(link)
    users.set(user.id,row)
  }
  const lines = [start,'## Merged pull requests','','| Contributor | GitHub user ID | Pull requests |','| --- | --- | --- |']
  for (const [id,{login,links}] of users) lines.push('| [@'+login+'](https://github.com/'+login+') | '+id+' | '+links.join(' ')+' |')
  if (pending.length) lines.push('','Pending attribution · '+pending.join(' '))
  lines.push(end)
  const block = lines.join('\n')
  const access = text.indexOf('## Contributor Key access')
  if (access<0 || text.indexOf('## Approved GitHub IDs')<=access) throw new Error('Missing access boundary')
  const i=text.indexOf(start), j=text.indexOf(end)
  if (i<0 && j<0) return text.slice(0,access)+block+'\n\n'+text.slice(access)
  if (i<0 || j<=i || j>=access || text.lastIndexOf(start)!==i || text.lastIndexOf(end)!==j) throw new Error('Invalid credits boundary')
  for (const match of text.slice(i,j).matchAll(/\/pull\/(\d+)\)/g)) {
    if (!seen.has(Number(match[1]))) throw new Error('Incomplete pull request listing. Retry.')
  }
  return text.slice(0,i)+block+text.slice(j+end.length)
}

export async function syncCredits(github,token,secret) {
  for (let attempt=0;attempt<4;attempt++) {
    try {
      const file=await github(path,token)
      if(file.type!=='file' || file.encoding!=='base64' || !file.sha) throw new Error('Missing credits')
      const old = Buffer.from(file.content,'base64').toString('utf8')
      const pulls=[]
      for(let page=1;;page++) {
        const rows=await github('/repos/'+repo+'/pulls?state=closed&sort=created&direction=asc&per_page=100&page='+page,token)
        pulls.push(...rows)
        if(rows.length<100) break
      }
      const next=renderCredits(old,pulls,secret)
      if (next===old) return
      await github(path,token,'PUT',{message:'Reconcile merged pull request credits',content:Buffer.from(next).toString('base64'),sha:file.sha})
      return
    } catch(error) {
      if(attempt===3) throw error
      await wait(1000*(attempt+1))
    }
  }
}
