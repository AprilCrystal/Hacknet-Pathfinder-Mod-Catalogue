import { createHmac } from 'node:crypto'
import { setTimeout as wait } from 'node:timers/promises'

const source = 'AprilCrystal/Hacknet-Pathfinder-Mod-Catalogue'
const origin = 'https://rtsp-aprilcrystal.com'

export async function reconcile(event, github) {
  const secret = process.env.CATALOGUE_REVIEW_SECRET
  if (!secret || secret.length < 32) throw new Error('Missing review configuration')
  const health = process.env.GITHUB_EVENT_NAME === 'push'
  const number = health ? 0 : Number(event.pull_request?.number ?? event.inputs?.pull_request)
  if (!health && (!Number.isSafeInteger(number) || number < 1)) throw new Error('Invalid PR number')
  let result
  for (let attempt = 0; attempt < 3; attempt++) {
    const time = String(Date.now())
    const signature = createHmac('sha256',secret).update(JSON.stringify(['rtsp-details-v1',source,number,time])).digest('hex')
    const response = await fetch(origin + '/api/detail-proposals/notify?pr=' + number, {
      method:'POST', redirect:'error', signal:AbortSignal.timeout(40000),
      headers:{ 'X-Detail-Time':time, 'X-Detail-Signature':signature }
    }).catch(() => null)
    if (response && response.status < 500) {
      result = await response.json()
      // A just-merged pull may still read as open for a moment.
      if (!event.pull_request?.merged || !result.ok || result.state === 'published') break
    }
    await wait(1500 * (attempt+1))
  }
  if (!result || result.code === 'invalid-notification') throw new Error('Worker unavailable or authentication failed. Retry this run.')
  if (health) {
    if (result.state !== 'ready') throw new Error('Worker readiness check failed')
    console.log('Authenticated detail callback ready')
    return
  }
  if (result.state === 'closed' && !event.pull_request?.merged) return
  if (event.pull_request?.merged && result.ok && result.state !== 'published') throw new Error('Merge not visible yet. Retry.')
  const marker = '<!-- rtsp-details-status -->'
  const title = '### R.T.S.P · 模组详情审核'
  let body
  if (!result.ok) {
    const reasons = {
      conflict:'线上正文已更新，请基于最新版本重新提交。',
      'approval-required':'当前提交未获得有效的站内批准。请重新提交并在合并前完成审核。',
      'owner-changed':'审核者已失去该模组的权限，请重新申请审核。',
      'missing-mod':'目录中找不到该模组。', unchanged:'正文没有变化。',
      'duplicate-id':'提案 ID 已使用，请更换 ID。', 'file-mismatch':'最终文件与审核版本不符。'
    }
    body = '检查未通过，未发布。' + (reasons[result.code] ?? '请只新增一个合法的详情 JSON 文件，检查路径、字段、版本和正文。')
  } else if (result.state === 'published') {
    body = '已核验审批和合并后的文件，详情已发布。'
  } else {
    const link = origin + '/mod?id=' + result.modId + '&pr=' + number
    const status = {approve:'已批准，请维护者确认后合并。',reject:'已拒绝，请修改后重新审核。',pending:'等待所有者或管理员在站内批准。'}
    body = ['文件和基础版本检查通过。' + status[result.state], '提交 `' + result.head + '` · 基础版本 ' + result.baseVersion,
      '[所有者审核](' + link + ') · [管理员审核](' + origin + '/admin?detailPr=' + number + ')',
      '请核实相关性、兼容性、署名和链接。新提交须重新审核。未经站内批准的合并不会发布。'].join('\n\n')
  }
  const token = process.env.GITHUB_TOKEN
  const path = '/repos/' + source + '/issues/' + number + '/comments'
  const comments = await github(path + '?per_page=100', token)
  const prior = comments.find(c => c.user.login === 'github-actions[bot]' && c.body.startsWith(marker))
  const text = [marker,title,body].join('\n\n')
  if (prior?.body !== text) await github(prior ? '/repos/' + source + '/issues/comments/' + prior.id : path,
    token, prior ? 'PATCH' : 'POST', {body:text})
  if (!result.ok || result.state === 'reject') throw new Error('Detail review failed: ' + (result.code ?? result.state))
}
