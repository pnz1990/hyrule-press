// Run with node tests/atlas.cjs at repository root.
const fs=require('node:fs'),assert=require('node:assert/strict')
const document={querySelectorAll:()=>[],documentElement:{style:{setProperty(){}}}}
const matchMedia=()=>({matches:false}),localStorage={getItem:()=>null,setItem(){}},bar={},book={},drawer={},window={}
eval(['data.js','routes.js','floors.js','atlas.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n')+fs.readFileSync('app.js','utf8').split('bar.oninput=')[0]+`
assert.equal(N,144)
assert.equal(allSteps.length,222)
assert.equal(new Set(allSteps.map(t=>t.id)).size,222)
for(const p of plates){
 assert.equal(p.steps.length,6)
 for(const [j,t] of p.steps.entries()){
  assert.ok(tasks.some(task=>task.id===t.parent))
  const map=planView(p,j)
  if(p.i<31){
   const file=map.match(/href="(floors[^"]+)"/)[1]
   assert.ok(fs.existsSync(file),file)
   assert.equal(trails[p.i].length,6)
  }
  assert.ok(map.includes('stop current'))
 }
}
for(const single of [true,false]){
 mq.matches=single
 for(let n=0;n<N;n++){
  let content=pageContent(n)
  assert.ok(!content.includes('undefined'),title(n))
  for(const match of content.matchAll(/onclick="(.*?)"/g))new Function(match[1])
 }
}
focusStop=()=>{}
for(const t of allSteps){
 changeStep(t.id,true)
 assert.ok(stepDone(t))
 const order=where(t).chapter.parts.flatMap(p=>p.steps)
 assert.equal(resumeRoute(),order.find(s=>!stepDone(s)))
}
assert.ok(Object.keys(groups).every(k=>state.done[k]))
changeStep('18.3',false)
assert.equal(resumeRoute().id,'18.3')
assert.ok(recommendations().includes('Look under the float'))
assert.equal(allSteps.filter(stepDone).length,221)
console.log('144 pages, 222 linked stops, floor assets and progress checks passed')
`)
