import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createHmac } from 'node:crypto'
import { parseProposal } from './detail-format.mjs'
import { reconcile } from './notify-details.mjs'
import { reviewLane } from './review-submission.mjs'

const repo = 'AprilCrystal/Hacknet-Pathfinder-Mod-Catalogue'
const path = 'proposals/details/mod-a/abcd.json'
const data = {modId:'mod-a',baseVersion:0,body:'## Example'}

test('only accepts a dedicated path and exact detail schema', () => {
  assert.equal(parseProposal(path,data).proposalId,'abcd')
  for (const candidate of [ {...data,modId:'wrong'}, {...data,login:'fake'}, {...data,baseVersion:-1},
    {...data,body:'x'.repeat(20001)}, {...data,body:'<iframe>'} ]) assert.throws(()=>parseProposal(path,candidate))
  assert.throws(()=>parseProposal('data/mods.json',data))
})

test('detail branches are outside the trusted catalogue merge lane', () => {
  const secret='x'.repeat(40)
  const pr={state:'open',base:{repo:{full_name:repo},ref:'main'},head:{repo:{full_name:repo},sha:'e'.repeat(40),ref:'details/abcd'}}
  assert.equal(reviewLane(pr,secret),null)
  pr.head.ref='catalogue/trusted-edit-12345678-abcd1234'
  const marker=createHmac('sha256',secret).update(JSON.stringify(['rtsp-catalogue-review-v1',repo,'main',pr.head.ref,pr.head.sha,'trusted'])).digest('hex')
  pr.body='<!-- rtsp-review-v1:'+marker+' -->'
  assert.equal(reviewLane(pr,secret),'trusted')
})

test('signed callback links the correct mod and explains conflicts',async t=>{
  const secret = 'd'.repeat(40)
  process.env.CATALOGUE_REVIEW_SECRET=secret
  process.env.GITHUB_EVENT_NAME='pull_request_target'
  let result = {ok:true,state:'pending',head:'c'.repeat(40),modId:'mod-a',baseVersion:0}
  t.mock.method(globalThis,'fetch',async (url,options)=>{
    assert.equal(url,'https://rtsp-aprilcrystal.com/api/detail-proposals/notify?pr=7')
    const time=options.headers['X-Detail-Time']
    assert.equal(options.headers['X-Detail-Signature'],createHmac('sha256',secret).update(JSON.stringify(['rtsp-details-v1',repo,7,time])).digest('hex'))
    return Response.json(result)
  })
  const messages=[]
  const github=async (path,token,method,payload)=>method ? messages.push(payload.body) : []
  await reconcile({pull_request:{number:7}},github)
  assert.match(messages[0],/mod\?id=mod-a&pr=7/)
  result={ok:false,code:'conflict'}
  await assert.rejects(reconcile({pull_request:{number:7,merged:true}},github))
  assert.match(messages[1],/重新提交/)
  result={ok:true,state:'published'}
  await reconcile({inputs:{pull_request:'7'}},github)
  assert.match(messages[2],/已发布/)
})
