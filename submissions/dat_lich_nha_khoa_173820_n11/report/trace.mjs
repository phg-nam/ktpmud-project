// Checks identifiers and evidence references. Does not execute business logic.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const read=file=>readFileSync(new URL(file,import.meta.url),'utf8')
const srs=read('SRS_RTM.md'),trace=read('Kiem_chung.md'),cases=read('Test_Report_v1.md')
for (let n=1;n<=9;n++) {
  const id='0'+n
  for (const part of ['FR','US','AC']){
    assert(srs.includes(part+id) && trace.includes(part+id),part+id)
  }
}
for(const line of trace.split('\n').filter(l=>l.startsWith('| FR') || l.startsWith('| US'))){
  const evidence=line.split('|').at(-3)
  for (const m of evidence.matchAll(/[0-9]{2}/g)){
    if(!evidence.includes('KT'))continue
    assert(cases.includes('| KT'+m[0]+' |'),m[0])
  }
}
const api=JSON.parse(read('openapi.json'))
assert.equal(Object.keys(api.paths).length,8)
assert(api.components.schemas.DataApiError.properties.message)
for(const [path,v] of Object.entries(api.paths)){
  assert.equal(v.post.responses['400'].content['application/json'].schema.$ref,'#/components/schemas/DataApiError')
  assert(read('evidence_0501/web.txt').includes('PASS POST /rest/v1'+path+' '),path)
}
const sql=read('../src/supabase/phase4.sql')+read('../src/supabase/phase6.sql')
for(const code of ['SLOT_FULL','SLOT_PAST','INVALID_SLOT','ACCOUNT_SLOT_TAKEN']){
  assert(sql.includes(code) && read('../src/src/lib/slots.js').includes(code) && trace.includes(code),code)
}
console.log('PASS references: FR01-09, US01-09, AC01-09, KT references, 8 API paths, 4 SQL/UI errors.')
