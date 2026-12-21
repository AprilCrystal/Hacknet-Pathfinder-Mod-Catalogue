import { createHmac, timingSafeEqual } from 'node:crypto'

const repo = 'AprilCrystal/Hacknet-Pathfinder-Mod-Catalogue'
export function verifiedIdentity(pr,secret) {
  if (!(secret?.length>=32) || pr.base?.repo?.full_name!==repo || pr.base.ref!=='main' ||
      pr.head?.repo?.full_name!==repo || !Number.isSafeInteger(pr.number) || !/^[a-f0-9]{40}$/.test(pr.head.sha ?? '')) return null
  const matches = [...(pr.body || '').matchAll(/<!-- rtsp-submission-v2:(\{[^\r\n]*?\}):([a-f0-9]{64}) -->/g)]
  if (matches.length!==1) return null
  const [,raw,signature] = matches[0]
  const expected = createHmac('sha256',secret).update(raw).digest()
  if (!timingSafeEqual(Buffer.from(signature,'hex'),expected)) return null
  const data = JSON.parse(raw)
  const {githubUserId,githubLogin} = data.submittedBy || {}
  if (data.version!==2 || data.repo!==repo || data.base!=='main' || data.number!==pr.number ||
      data.branch!==pr.head.ref || data.head!==pr.head.sha || !Number.isSafeInteger(githubUserId) || githubUserId<1 ||
      !/^[a-z0-9][a-z0-9-]{0,38}$/i.test(githubLogin ?? '')) return null
  const lane = data.branch.match(/^catalogue\/(public|trusted)-(create|edit|batch)-\d+-[a-f0-9]{8}$/)?.[1]
  if (data.review==='details' ? !/^details\/[a-f0-9-]+$/.test(data.branch) : !lane || lane!==data.review) return null
  return data
}

export async function moderate(pr,diff,secret,send=fetch) {
  const probe = !pr
  const time = String(Date.now())
  const body = JSON.stringify(probe ? {probe:true} : {
    number:pr.number,head:pr.head.sha,branch:pr.head.ref,entries:diff.changes.map(change=>change.after)
  })
  const signature = createHmac('sha256',secret).update('rtsp-moderation-v1\n'+time+'\n'+body).digest('hex')
  const response = await send('https://rtsp-aprilcrystal.com/api/catalogue/moderate',{
    method:'POST',redirect:'error',signal:AbortSignal.timeout(55000),body,
    headers:{'Content-Type':'application/json','X-Review-Time':time,'X-Review-Signature':signature}
  })
  if (!response.ok) throw new Error('Review did not pass. Check the submission and Key status before retrying.')
  const result = await response.json()
  if (result.ok!==true || (!probe && (result.number!==pr.number || result.head!==pr.head.sha))) throw new Error('Unverified review result.')
}
