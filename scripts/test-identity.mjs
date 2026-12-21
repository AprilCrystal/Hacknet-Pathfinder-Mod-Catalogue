import test from 'node:test'
import assert from 'node:assert/strict'
import { createHmac } from 'node:crypto'
import { verifiedIdentity, moderate } from './identity.mjs'
import { reviewLane, catalogueDiff } from './review-submission.mjs'
import { renderCredits, syncCredits } from './credits.mjs'

const secret='f'.repeat(40)
const repo='AprilCrystal/Hacknet-Pathfinder-Mod-Catalogue'
const sha='e'.repeat(40)
function fixture(review='trusted'){
  const branch=review==='details'?'details/abcd':'catalogue/'+review+'-edit-12345678-aaaaaaaa'
  const metadata={version:2,repo,base:'main',number:98,branch,head:sha,review,submittedBy:{githubUserId:123,githubLogin:'writer'}}
  const raw=JSON.stringify(metadata)
  const signature=createHmac('sha256',secret).update(raw).digest('hex')
  return {number:98,merged_at:'date',state:'open',user:{type:'Bot'},head:{ref:branch,sha,repo:{full_name:repo}},
    base:{ref:'main',repo:{full_name:repo}},body:'<!-- rtsp-submission-v2:'+raw+':'+signature+' -->'}
}
test('only signed branch, PR number and commit identify the submitter',()=>{
  for(const lane of ['trusted','public','details']){
    const pr=fixture(lane)
    assert.equal(verifiedIdentity(pr,secret).submittedBy.githubUserId,123)
    assert.equal(reviewLane(pr,secret),lane==='details'?null:lane)
    for(const patch of [{number:99},{head:{...pr.head,sha:'a'.repeat(40)}},{body:pr.body.replace('writer','other')},{body:pr.body+pr.body}]){
      assert.equal(verifiedIdentity({...pr,...patch},secret),null)
    }
  }
})
test('reconciliation preserves permissions, tracks unknown bots and survives duplicate callbacks and renames',()=>{
  const original='# Credits\n## Contributor Key access\n## Approved GitHub IDs\n- 456\n'
  const pr=fixture()
  const rows=[pr,pr,{...pr,number:100,user:{type:'User',login:'new-login',id:123}},
    {...pr,number:101},{...pr,number:102,merged_at:null}]
  const next=renderCredits(original,rows,secret)
  assert.ok(next.endsWith(original.slice(original.indexOf('## Contributor'))))
  assert.equal(next.match(/\/pull\/98\)/g).length,1)
  assert.match(next,/new-login/)
  assert.match(next,/Pending attribution.*101/)
  assert.doesNotMatch(next,/102/)
  assert.equal(renderCredits(next,rows,secret),next)
})
test('retries a competing approval using fresh content and revision',async()=>{
  let sha='first',calls=0
  await syncCredits(async(path,token,method,payload)=>{
    if (path.includes('/pulls?')) return [fixture()]
    if (!method) return {type:'file',encoding:'base64',sha,content:Buffer.from('## Contributor Key access\n## Approved GitHub IDs\n'+(calls?'- 555\n':'')).toString('base64')}
    if (!calls++) {sha='second';throw Error('conflict')}
    assert.equal(payload.sha,'second')
    assert.match(Buffer.from(payload.content,'base64').toString(),/- 555/)
  },'fixture',secret)
  assert.equal(calls,2)
})
test('all changed entries covered and only exact positive moderation succeeds',async()=>{
  const pr=fixture()
  const diff=catalogueDiff({mods:[{id:'a',dependencies:[]}]},{mods:[{id:'a'}]})
  assert.equal(diff.changes.length,1)
  await moderate(pr,diff,secret,async(url,o)=>{
    assert.deepEqual(JSON.parse(o.body).entries,[{id:'a'}])
    assert.ok(!o.body.includes(secret))
    return Response.json({ok:true,number:98,head:sha})
  })
  for(const resp of [{ok:false},{ok:true,number:98,head:'other'},{ok:true,number:9,head:sha}]){
    await assert.rejects(moderate(pr,diff,secret,async()=>Response.json(resp)))
  }
  await assert.rejects(moderate(pr,diff,secret,async()=>{throw Error('timeout')}))
})
