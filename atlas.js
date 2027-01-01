const routePage=p=>routeStart+2*p.i,where=t=>plates[parseInt(t.id)],stepDone=t=>!!(state.done[t.parent]||state.steps?.[t.id]),stepCount=p=>p.steps.filter(stepDone).length
const routeTitle=n=>n<routeStart?'Dungeon Atlas':plates[Math.floor((n-routeStart)/2)].chapter.name+' · '+plates[Math.floor((n-routeStart)/2)].name
let selected={}
function active(p){
 const first=p.steps.findIndex(t=>!stepDone(t))
 return selected[p.i]??(first<0?5:first)
}
function jumpStep(id,detail=false){
 const [i,j]=id.split('.').map(Number)
 selected[i]=j
 go(routeStart+i*2+(detail?1:0))
}
function jumpGroup(id){
 const t=groups[id].find(s=>!stepDone(s))||groups[id][0]
 jumpStep(t.id)
}
function changeStep(id,value){
 const t=allSteps.find(s=>s.id===id),group=groups[t.parent],p=where(t)
 state.steps??={}
 if(state.done[t.parent])for(const s of group)state.steps[s.id]=true
 state.done[t.parent]=false
 state.steps[id]=value
 state.resumeStep=id
 if(group.every(stepDone)){
   state.done[t.parent]=true
   for(const s of group)delete state.steps[s.id]
 }
 let j=p.steps.indexOf(t)
 if(value){let k=p.steps.findIndex((s,i)=>i>j&&!stepDone(s));if(k<0)k=p.steps.findIndex(s=>!stepDone(s));if(k>=0)j=k}
 save()
 focusStop(p.i,j)
}
function focusStop(i,j){
 selected[i]=j
 const p=plates[i],t=p.steps[j]
 sheet.querySelectorAll('.stop,.direction').forEach(el=>{const s=p.steps[+el.dataset.n];el.classList.toggle('current',+el.dataset.n===j);el.classList.toggle('visited',stepDone(s));el.setAttribute('aria-current',+el.dataset.n===j?'step':'false')})
 const map=sheet.querySelector(".mapBody");if(map)map.innerHTML=planView(p,j)
 const note=sheet.querySelector('.field')
 if(note){note.innerHTML=field(p,j);note.scrollTop=0}
 sheet.querySelectorAll('.score').forEach(e=>e.textContent=stepCount(p)+' / 6')
 sheet.querySelectorAll('.direction input').forEach((el,k)=>el.checked=stepDone(p.steps[k]))
 const line=sheet.querySelector('.direction.current')
 if(line){const box=line.closest('.log');if(line.offsetTop<box.scrollTop||line.offsetTop+line.offsetHeight>box.scrollTop+box.clientHeight)box.scrollTop=line.offsetTop-6}
 update()
}
function resumeRoute(){
 const last=allSteps.find(t=>t.id===state.resumeStep)
 if(!last)return
 const order=where(last).chapter.parts.flatMap(p=>p.steps)
 return order.slice(order.indexOf(last)).find(t=>!stepDone(t))||order.find(t=>!stepDone(t))
}
function routeSearch(matches){
 return plates.flatMap(p=>p.steps.filter(t=>matches([p.chapter.name,p.chapter.age,p.name,p.level,t.action,t.label,t.detail].join(' '))).map(t=>`<button onclick="jumpStep('${t.id}')"><span><strong>${p.chapter.name} · ${t.action}</strong><small>${t.detail}</small></span><b>${routePage(p)+1}</b></button>`)).join('')
}
function routeIndex(){
 return '<div class="line">Dungeon atlas · 37 illustrated routes</div>'+chapters.map(c=>row(routePage(c.parts[0]),c.age+' · '+c.parts.length+' parts · '+c.loot,'',c.name)).join('')
}
function atlasMenu(n){
 const first=n===68
 return `<div class="inner toc atlasMenu"><div class="kicker">Special supplement <b>${first?'1 / 2':'2 / 2'}</b></div><h1>Dungeon atlas</h1><div class="entries">${chapters.slice(first?0:6,first?6:12).map(c=>{
 let p=c.parts.find(v=>stepCount(v)<6)||c.parts[0]
 return `<button class="entry" onclick="go(${routePage(p)})"><img src="${pic(c.art)}" alt=""><span><strong>${c.name}</strong><small>${c.age} · ${c.parts.length} parts · ${c.parts.reduce((a,x)=>a+stepCount(x),0)}/${c.parts.length*6} steps</small></span><b>${routePage(p)+1}</b></button>`}).join('')}</div><button class="other" onclick="go(${first?69:68})">${first?'Water Temple to Proving Grounds':'Deku Tree to Ice Cavern'}</button>${folio(n)}</div>`
}
function showDirectory(){
 drawer.className='Routes';heading.textContent='Dungeon atlas';tools.innerHTML='Choose a dungeon, then select a part above the map.';results.innerHTML=chapters.map(c=>`<details ${c.parts.some(p=>routePage(p)===base()||routePage(p)+1===base())?'open':''}><summary>${c.name}<small> ${c.parts.reduce((a,x)=>a+stepCount(x),0)} / ${6*c.parts.length}</small></summary>${c.parts.map(p=>row(routePage(p),p.level,'',p.number+'. '+p.name)).join('')}</details>`).join('');drawer.showModal();results.scrollTop=0
}
const floorRefs=['area=d0','area=d1','area=d2','area=d5','area=d6','area=d4','area=d7','area=d3','area=d8','area=d9','place=d11','area=d10']
const rooms={
 o:'M-34 -14L-15 -31H15L34 -14V14L16 30H-16L-34 14Z',
 k:'M-33 -24H-12V-31H12V-24H33V23H-33Z',
 b:'M-36 -9L-26 -24L-10 -31H10L26 -24L36 -9V10L26 23L10 29H-10L-26 23L-36 10Z',
 c:'M-36 -15L-23 -27H7L15 -20H30L36 7L23 25H-20L-36 13Z',
 s:'M-32 -20H-11V-30H11V-20H32V21H12V28H-12V21H-32Z',
 w:'M-35 -24H34V-8L27 0L34 9V24H-35V7L-27 0L-35 -7Z'
}
function diagram(p,j,big=false){
 const uid='plate'+p.i+(big?'z':'a'),points=p.steps.map(t=>[60+t.x*100,47+t.y*101])
 let paths=points.slice(1).map(([x,y],k)=>{
  const [u,v]=points[k],angle=Math.atan2(y-v,x-u),mid=[(x+u)/2,(y+v)/2]
  return {d:'M'+u+' '+v+' L'+x+' '+y,arrow:`<path transform="translate(${mid}) rotate(${angle*180/Math.PI})" d="M-8 -7L7 0L-8 7L-4 0Z" fill="#ffdc63" stroke="#3a291b" stroke-width="1.8"/>`}
 })
 const links=(width,stroke,dash='')=>paths.map(r=>`<path d="${r.d}" stroke="${stroke}" stroke-width="${width}" stroke-dasharray="${dash}"/>`).join('')
 return `<svg class="plan" viewBox="0 0 520 410" aria-label="${p.name}, schematic route in travel order" style="--tone:${p.chapter.ink}">
 <defs><pattern id="${uid}" width="18" height="12" patternUnits="userSpaceOnUse"><path d="M0 0H18M0 6H18M5 0V6M14 6V12" stroke="#ffe9af" stroke-opacity=".32" fill="none"/></pattern></defs>
 <path d="M6 24V6H24M496 6H514V24M514 386V404H496M6 386V404H24" stroke="#827453" stroke-width="2.5" fill="none"/>
 ${links(24,'#372f23')}${links(19,'#ac9c74')}${links(14,p.chapter.ink)}${links(4,'#ffdc63','7 4')}
 ${paths.map(v=>v.arrow).join('')}
 ${p.steps.map((s,k)=>`<g transform="translate(${points[k]})" class="stop ${k===j?'current':''} ${stepDone(s)?'visited':''}" data-n="${k}" tabindex="0" role="button" aria-current="${k===j?'step':'false'}" aria-label="${k+1}. ${s.action}" onclick="selectPoint(${p.i},${k},${big})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();this.dispatchEvent(new Event('click'))}">
 <path d="${rooms[s.type]}" transform="translate(0,4)" fill="#4d412b" stroke="#4d412b" stroke-width="5"/>
 <path d="${rooms[s.type]}" fill="var(--tone)" stroke="#342f21" stroke-width="5"/><path d="${rooms[s.type]}" fill="url(#${uid})" stroke="#ddc48c" stroke-width="2"/>
 <path d="${rooms[s.type]}" transform="scale(.85)" fill="none" stroke="#201b1255" stroke-width="2"/>
 <circle class="pin" r="18"/><text class="digit" y="8">${k+1}</text>
 <path class="tick" d="M15 -19l5 5 11 -12" fill="none" stroke="#fff3b8" stroke-width="5"/>
 <rect x="-49" y="30" width="98" height="24" rx="3" fill="#f8efd7" opacity=".97"/>
 <text class="roomLabel" y="49" ${s.label.length>10?'textLength="94" lengthAdjust="spacingAndGlyphs"':''}>${s.label}</text></g>`).join('')}</svg>`
}
function selectPoint(i,j,big){
 focusStop(i,j)
 if(big)expandPlan(i)
}
function expandPlan(i){
 const p=plates[i],j=active(p),t=p.steps[j]
 drawer.className='bigMap';heading.textContent=p.chapter.name;tools.innerHTML=''
 results.innerHTML=planView(p,j,true)+`<div class="caption"><b>${j+1} · ${t.action}</b> ${t.detail}</div>`
 if(!drawer.open)drawer.showModal()
}
function field(p,j){
 const t=p.steps[j],done=stepDone(t)
 return `<div><strong>${j+1}. ${t.action}</strong> ${t.detail}</div><div class="fieldControls"><button onclick="changeStep('${t.id}',${!done})">${done?'✓ Done · undo':'Mark done'}</button>${stepCount(p)===6?`<button onclick="go(${p.i+1<plates.length?routePage(p)+2:68})">${p.i+1<plates.length?'Next route':'All routes'}</button>`:`<button onclick="focusStop(${p.i},${(j+1)%6})">Next step</button>`}</div>`
}
function atlasPage(n){
 if(n<routeStart)return atlasMenu(n)
 const p=plates[Math.floor((n-routeStart)/2)],c=p.chapter,j=active(p),right=n%2,baseN=routePage(p)
 const tabs=c.parts.map(x=>`<button ${p===x?'class="on" aria-current="page"':''} title="${x.name}" aria-label="Part ${x.number} · ${x.name}" onclick="go(${routePage(x)+right})">${x.number}</button>`).join('')
 const top=`<div class="kicker"><button onclick="showDirectory()">☰　Dungeon atlas</button><b>${c.age}　◆　<span class="score">${stepCount(p)} / 6</span></b></div>`
 const control=`<div class="parts"><span>Part</span>${tabs}<button class="switchView" onclick="go(${baseN+1-right})">${right?'Map':'Steps'}</button><button class="zoomMap" onclick="expandPlan(${p.i})">Enlarge</button></div>`
 return `<div class="inner atlas ${right?'notes':'carto'}" style="--tone:${c.ink}">${top}
 ${right?`<div class="panorama" style="background-image:linear-gradient(90deg,#081915ef,transparent),url(${pic(c.art)})"><small>${c.name}　 /　 ${pad(p.number)}</small><h3>${p.name}</h3></div><div class="mobileBar">${control}</div>
 <div class="log">${p.steps.map((t,k)=>`<div class="direction ${j===k?'current':''} ${stepDone(t)?'visited':''}" data-n="${k}"><button class="pick" onclick="${mq.matches?'jumpStep(\''+t.id+'\')':'focusStop('+p.i+','+k+')'}" aria-label="Find step ${k+1} on map">${k+1}</button><div><button class="action" onclick="focusStop(${p.i},${k})">${t.action}</button>${t.detail}</div><input type="checkbox" aria-label="Complete ${t.action}" ${stepDone(t)?'checked':''} onchange="changeStep('${t.id}',this.checked)"></div>`).join('')}
 <div class="tip"><b>FIELD NOTE　</b>${p.checkpoint}</div>
 ${c.spiders.length?`<div class="tokens">Gold Skulltulas ${c.spiders.map(x=>`<button onclick="go(${x+2})">${pages[x].title} · ${x+3}</button>`).join('')}</div>`:''}</div>`:
 `<div class="mapHead"><h3>${c.name}</h3><small>${p.level}</small></div>${control}
 <div class="mapBody">${planView(p,j)}</div>
 <div class="field">${field(p,j)}</div>`}${folio(n)}</div>`
}
