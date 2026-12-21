import test from 'node:test'
import assert from 'node:assert/strict'
import { compatibilityError } from './compatibility.mjs'

test('validate evidence targets, URLs and version references',()=>{
  const row={target:'game',version:'1',url:'https://example.org'}
  const check=(...rows)=>compatibilityError({supportedGameVersions:['1'],compatibilityEvidence:rows})
  assert.equal(check(row,{target:'pathfinder',version:'5',note:'tested'}),'')
  assert.ok(check(row,row))
  assert.ok(check({...row,version:'2'}))
  assert.ok(check({...row,url:'https://user@example.org'}))
  assert.ok(check({...row,url:'javascript:alert(1)'}))
})
