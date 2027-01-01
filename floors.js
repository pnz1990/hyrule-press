// Approximate landmarks on the supplied floor images. Each stop ends at its numbered pin.
// An intermediate pair routes a segment around a corner. Floor changes break the line.
const trails=[
'1:158,65|2:169,56|2:156,57 155,64 117,62|2:79,68 58,65|2:79,68 117,62 155,64 158,42|3:105,42 69,43',
'3:104,53|b1:139,23|b1:164,43|b1:136,68 104,79|b1:68,69 42,54|b2:104,133',
'1:68,125 68,96 40,94|1:68,94 96,94|1:103,62|1:124,48 145,52|1:153,93 98,94 68,94 68,71|1:43,68 22,68',
'2:23,65|2:23,95 65,95 104,95 154,57|2:151,93 104,94 104,81|2:67,89|1:68,73 69,43 69,12 52,12|1:68,12 68,34 83,33',
'1:83,132|1:83,82|b1:95,98|b1:108,97 110,80|b1:82,81 60,100|b1:82,81 82,112',
'1:83,46 60,46|1:83,46 107,41|1:83,46 62,23|1:83,46 102,16|1:83,46 83,9|b1:83,82',
'2:61,77|2:61,95 83,106|2:109,104|2:112,85|2:113,76|2:113,68',
'2:75,126|1:85,109 85,67|1:85,38 85,8|1:85,37 85,67 58,67 57,43|b1:56,30 101,27|1:124,34',
'1:25,69|2:34,70|3:33,70 33,10 54,10|2:68,9 85,6|3:33,10 41,9|1:16,42',
'2:34,70 34,10 52,10|2:68,9|2:85,6 101,9|3:110,10 139,10 139,72|1:139,45|1:139,78 139,68 85,68',
'b1:85,62|b2:77,74|b2:94,66|b2:85,43|b2:85,25|b2:85,17',
'1:46,99|1:85,77 126,77|1:126,48 121,26|1:126,48 126,94 127,126|1:126,77 178,77 178,94 192,94|3:193,74',
'3:137,29|3:139,52 120,68|3:146,68 147,115|3:136,105|2:166,74|3:70,45 69,42',
'3:47,74|3:33,74 12,74|4:13,74|4:31,74|5:34,75 50,78 54,61|5:33,61 33,75',
'3:47,74|3:37,74|1:85,94|1:79,65|1:79,39|1:85,75 39,74',
'1:84,135|1:85,98|1:76,65|1:76,36 93,14|1:76,10|1:76,7',
'1:78,70 45,70|1:41,50|1:29,41|1:33,63|1:33,80|1:35,98',
'3:104,136|1:104,103 147,103|3:138,102|1:147,103|1:105,103 105,123 46,123|2:46,103',
'1:105,97|2:139,98|2:159,82|b1:109,106|1:68,90|3:104,99 74,99',
'3:103,101 103,74|3:103,53|3:103,19 73,19|3:37,40|3:37,20|2:37,33 59,55',
'3:138,102|2:104,99|2:104,114|2:104,99 106,62|1:104,103 105,50|1:137,35',
'1:137,35|1:104,36 76,36|1:76,56|3:74,99|3:104,99 104,67|3:103,37',
'b1:95,138|b1:95,110|b1:116,88|b2:112,103|b1:94,33|b2:94,6',
'b1:94,97|b1:105,98|b1:33,89|b1:65,89 66,69 119,69|b1:128,82|b1:96,82 86,74',
'b1:185,62|b1:117,61|b1:81,69|b1:149,62|b2:161,62|b3:162,66',
'b3:197,123|b3:114,127|b3:129,119|b3:128,93|b3:150,78|b3:170,66',
'b4:164,54|b4:139,54 50,54|b4:50,67|b4:50,54 30,54 30,69|b4:30,38|b4:30,54 50,54 50,90',
'1:82,131|1:82,81 46,81|1:16,81 16,23|1:51,23 64,31|1:36,32 36,83|2:36,54',
'2:82,43|2:69,31|3:30,71|3:17,91 17,120|3:16,146|1:82,81 116,81',
'1:147,81|1:147,42 139,12|2:133,45|2:82,34|3:148,43|3:148,104 147,146',
'4:106,62|4:105,42|4:105,26|4:105,42 52,41|3:82,39|3:82,6'
].map(line=>line.split('|').map(s=>{
 let [f,path]=s.split(':')
 return {floor:f.length===1?f+'f':f,path,at:path.split(' ').at(-1)}
}))
let overview=false
function switchPlan(i,big){
 overview=!overview
 focusStop(i,active(plates[i]))
 if(big)expandPlan(i)
}
function planView(p,j,big=false){
 const track=trails[p.i],hasFloor=track&&!overview,ref=floorRefs[chapters.indexOf(p.chapter)]
 const floor=track?.[j].floor,src='floors/'+ref.slice(5)+'-'+floor+'.jpg'
 let html
 if(hasFloor){
  let pins='',lines='',last=null
  track.forEach(({floor:f,path,at},k)=>{
   if(f!==floor){last=null;return}
   if(last)lines+='<polyline points="'+last+' '+path+'" stroke="#341809" stroke-width="3.4"/><polyline points="'+last+' '+path+'" stroke="'+(k===j?'#fff280':'#ffbc38')+'" stroke-width="1.9" stroke-dasharray="4 1.2"/>'
   last=at
   let pin=`<g tabindex="0" role="button" aria-label="${k+1}. ${p.steps[k].action}" class="stop ${k===j?'current':''} ${stepDone(p.steps[k])?'visited':''}" data-n="${k}" transform="translate(${at}) scale(.34)" onclick="selectPoint(${p.i},${k},${big})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();this.dispatchEvent(new Event('click'))}"><circle r="24" fill="transparent"/><circle class="pin" r="18"/><text class="digit" y="8">${k+1}</text></g>`
   pins=k===j?pins+pin:pin+pins
  })
  html=`<svg class="plan floor" viewBox="-5 -6 220 162" aria-label="${p.chapter.name} · ${floor.toUpperCase()} · approximate landmarks"><image width="210" height="150" preserveAspectRatio="none" href="${src}"/><g fill="none" stroke-linejoin="round">${lines}</g>${pins}</svg>`
 }else html=diagram(p,j,big)
 const rail=hasFloor?`<div class="floorRail">${track.map((v,k)=>`<button aria-label="Step ${k+1}, ${v.floor.toUpperCase()}, ${p.steps[k].action}" aria-pressed="${k===j}" class="${stepDone(p.steps[k])?'checked':''}" onclick="selectPoint(${p.i},${k},${big})"><b>${k+1}</b> ${v.floor.toUpperCase()}</button>`).join('')}</div>`:''
 return html+rail+`<div class="keyline">${track?`<button onclick="switchPlan(${p.i},${big})">${hasFloor?'Route overview':'Floor plan'}</button>`:''}<span>${hasFloor?floor.toUpperCase()+' · Approx. route':'Diagram · not to scale'}</span><a href="https://questfern.com/oot/guides/interactive-map/?${ref}" target="_blank" rel="noopener">QuestFern ↗</a></div>`
}
