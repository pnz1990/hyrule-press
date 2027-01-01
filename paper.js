// A page is a chain of rigid strips. Each hinge rotates around a sloping
// line on its parent, preserving the distance between points along the fold.
const paperMotion=(()=>{
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 const clamp=v=>Math.max(0,Math.min(1,v)),pi=Math.PI
 let gesture,flight,raf,suppressUntil=0
 function layer(parent,cls){
  const el=document.createElement('div')
  el.className=cls;parent.append(el);return el
 }
 function copyPage(source,parent){
  const node=source.cloneNode(true)
  node.querySelectorAll('[id]').forEach(el=>el.removeAttribute('id'))
  parent.append(node)
  const scrollers=source.querySelectorAll('.story,.log,.field,.carto,.entries')
  node.querySelectorAll('.story,.log,.field,.carto,.entries').forEach((el,k)=>{el.scrollTop=scrollers[k].scrollTop})
  return node
 }
 function makeLeaf(parent,front,back,d,one,count){
  const leaf=layer(parent,'leaf')
  leaf.style.left=d>0&&!one?'50%':'0'
  leaf.style.perspectiveOrigin=d>0?'left center':'right center'
  const bands=Array.from({length:count},()=>{
   const strip=layer(leaf,'strip')
   copyPage(front,strip)
   if(back)copyPage(back,strip).classList.add('verso')
   const shade=layer(strip,'glaze')
   return {strip,shade}
  })
  return {leaf,bands}
 }
 function bend(f,page,t,tilt,rank){
  const {w,h,d,one}=f,{leaf,bands}=page
  const lift=Math.sin(t*pi),spine=d===1?0:w
  const slope=tilt*lift*.235*w/h
  // The inner hinge stays on the spine. The outer ones follow the grab.
  const width=(w-Math.abs(slope)*h)/bands.length
  const cut=k=>[0,h].map(y=>spine+d*(width*k+Math.abs(slope)*h/2+slope*(y-h/2)))
  const axis=new THREE.Vector3(d*slope,1,0).normalize()
  const rot=new THREE.Matrix4(),shift=new THREE.Matrix4(),pose=new THREE.Matrix4()
  const total=one?pi*.66:pi
  const root=Math.max(0,total*t-lift*(one?.71:.91))
  pose.makeTranslation(spine,0,0).multiply(rot.makeRotationY(-d*root)).multiply(shift.makeTranslation(-spine,0,0))
  leaf.style.zIndex=t<.5?100-rank:10+rank
  let angle=root
  for(let k=0;k<bands.length;k++){
   const {strip,shade}=bands[k],u=(k+.5)/bands.length
   const [a,b]=cut(k),[c,e]=cut(k+1)
   const theta=Math.min(pi,total*t+lift*(one?1.46:1.85)*(u-.5))
   pose.multiply(shift.makeTranslation(a,0,0)).multiply(rot.makeRotationAxis(axis,-d*(theta-angle))).multiply(shift.makeTranslation(-a,0,0))
   angle=theta
   const x1=k?a-d*.7:spine,x2=k?b-d*.7:spine
   const x3=k===bands.length-1?w-spine:c+d*.7,x4=k===bands.length-1?w-spine:e+d*.7
   strip.style.clipPath='polygon('+x1+'px 0,'+x3+'px 0,'+x4+'px 100%,'+x2+'px 100%)'
   strip.style.transform='matrix3d('+pose.elements.join(',')+')'
   // Perspective can expose the back slightly before a strip reaches 90°.
   const m=pose.elements
   const reverse=m[8]*(spine-m[12])+m[9]*(h/2-m[13])+m[10]*((one?1500:2200)-m[14])<0
   strip.classList.toggle('reverse',reverse)
   const glint=Math.exp(-Math.pow((theta-1.02)*4,2))
   shade.style.background=glint>.48?'rgba(255,249,212,'+(.19*lift*glint)+')':'rgba(40,21,4,'+(.33*lift*Math.sin(theta)**3)+')'
   strip.style.zIndex=String(k+1)
  }
 }
 function paint(f,value,tilt){
  let darkness=0
  f.leaves.forEach((leaf,k)=>{
   const t=clamp(value*(1+f.delay*(f.leaves.length-1))-k*f.delay)
   darkness=Math.max(darkness,Math.sin(t*pi))
   bend(f,leaf,t,tilt,k)
  })
  f.shadow.style.opacity=.32*darkness
  f.shadow.style.transform='translateX('+f.d*(.5-value)*62+'%)'
 }
 function finish(commit=true){
  cancelAnimationFrame(raf)
  if(!flight)return
  const f=flight;flight=null
  if(!commit){
   f.previous.forEach(el=>el.style.opacity='')
   state.page=f.oldPage
   sheet.replaceChildren(...f.previous)
   f.previous.forEach((el,i)=>el.querySelectorAll('.story,.log,.field,.carto,.entries').forEach((e,k)=>e.scrollTop=f.oldOffsets[i][k]))
   update()
  }
  f.stage.remove()
  book.classList.remove('turning')
 }
 function start(n,id,drag=false,instant=false){
  finish(!flight?.returning)
  drawer.close()
  const old=base(),oldPage=state.page,one=mq.matches,size=one?1:2
  const previous=[...sheet.children],w=book.clientWidth/size
  const oldOffsets=previous.map(el=>Array.from(el.querySelectorAll('.story,.log,.field,.carto,.entries'),e=>e.scrollTop))
  state.page=Math.max(0,Math.min(N-1,n))
  const dest=base(),d=Math.sign(dest-old)
  if(!drag){save();if(linkedPage())history.replaceState(null,"","#page-"+(state.page+1))}
  render()
  if(id){
   let el=sheet.querySelector('[data-id="'+id+'"]')
   if(el){el.classList.add('hit');let box=el.closest('.story');box.scrollTop=el.offsetTop-box.offsetTop-40}
  }
  if(!d||instant||reduce.matches||!window.THREE||!w)return
  const stage=layer(book,'turnStage'+(one?' single':''))
  stage.inert=true;stage.setAttribute('aria-hidden','true')
  book.classList.add('turning')
  const stack=layer(stage,'stationary')
  stack.append(...previous)
  previous.forEach((el,i)=>el.querySelectorAll('.story,.log,.field,.carto,.entries').forEach((e,k)=>e.scrollTop=oldOffsets[i][k]))
  const side=d>0&&!one?1:0
  const shadow=layer(layer(stage,'shadeMask'),'cast')
  const distance=Math.abs(dest-old)/size,num=Math.min(distance,one?4:5)
  const leaves=[]
  const sample=x=>{
   const el=document.createElement('section')
   el.className='paper '+(x%2&&!one?'r ':'')+(x===0?'cover':x>1?'article':'')
   el.innerHTML=pageContent(x)
   return el
  }
  for(let k=0;k<num;k++){
   const page=old+d*size*Math.round(k*distance/num)
   const front=k?sample(page+side):previous[side]
   const back=one?null:k===num-1?sheet.children[1-side]:sample(page+d*size+1-side)
   leaves.push(makeLeaf(stage,front,back,d,one,num===1?10:4))
  }
  previous[side].style.opacity='0'
  flight={stage,leaves,shadow,w,h:book.clientHeight,d,one,oldPage,previous,oldOffsets,delay:.34,value:0,tilt:.65}
  return flight
 }
 function settle(f,goal,speed=0){
  cancelAnimationFrame(raf)
  let time=performance.now(),v=speed
  const rate=(f.one?14:12)/(1+.20*(f.leaves.length-1))
  // Critically damped angular spring integrated exactly for variable refresh rates.
  function tick(now){
   if(flight!==f)return
   const dt=Math.min(.052,(now-time)/1000),decay=Math.exp(-rate*dt)
   time=now
   const offset=f.value-goal,impulse=v+rate*offset
   f.value=goal+(offset+impulse*dt)*decay
   v=(v-rate*impulse*dt)*decay
   if(Math.abs(f.value-goal)<.002&&Math.abs(v)<.05||goal===1&&f.value>=1||goal===0&&f.value<=0){
     finish(!!goal);return
   }
   paint(f,clamp(f.value),f.tilt)
   raf=requestAnimationFrame(tick)
  }
  raf=requestAnimationFrame(tick)
 }
 function navigate(n,id,instant){
  if(gesture?.f)finish(false)
  gesture=null
  const f=start(n,id,false,instant)
  if(f){paint(f,0,f.tilt);settle(f,1)}
 }
 book.addEventListener('pointerdown',e=>{
  if(flight?.returning)finish(false)
  if(!e.isPrimary||e.button!==0||e.target.closest('input,select,textarea'))return
  const rect=book.getBoundingClientRect()
  gesture={x:e.clientX,y:e.clientY,last:e.clientX,at:e.timeStamp,v:0,id:e.pointerId,grab:2*(e.clientY-rect.top)/rect.height-1}
 })
 book.addEventListener('pointermove',e=>{
  const g=gesture
  if(!g||g.id!==e.pointerId)return
  const dx=e.clientX-g.x,dy=e.clientY-g.y
  if(!g.d){
   if(Math.hypot(dx,dy)<7)return
   if(Math.abs(dx)<Math.abs(dy)*1.15){gesture=null;return}
   g.d=-Math.sign(dx)
   g.to=base()+g.d*(mq.matches?1:2)
   if(g.to<0||g.to>=N){gesture=null;return}
   book.setPointerCapture(e.pointerId)
   if(!reduce.matches&&window.THREE){g.f=start(g.to,null,true);if(g.f)paint(g.f,0,g.grab)}
  }
  g.distance=-g.d*dx
  if(!g.f)return
  const f=g.f
  g.v=g.v*.35-.65*g.d*(e.clientX-g.last)*1000/Math.max(5,e.timeStamp-g.at)/f.w
  g.last=e.clientX;g.at=e.timeStamp
  g.target=clamp(g.distance/(f.w*(f.one?1:1.8)))
  g.tilt=Math.max(-1.2,Math.min(1.2,g.grab-dy*3/f.h))
  if(g.animating)return
  g.animating=true
  function follow(){
   if(gesture!==g)return
   f.value+=(g.target-f.value)*.54;f.tilt+=(g.tilt-f.tilt)*.42
   paint(f,f.value,f.tilt)
   if(Math.abs(g.target-f.value)>.0007||Math.abs(g.tilt-f.tilt)>.005)raf=requestAnimationFrame(follow)
   else g.animating=false
  }
  raf=requestAnimationFrame(follow)
 })
 function release(e){
  const g=gesture
  if(!g||g.id!==e.pointerId)return
  gesture=null
  if(!g.d)return
  suppressUntil=performance.now()+220
  const speed=e.timeStamp-g.at>100?0:Math.max(-3,Math.min(g.v,3))
  const commit=e.type==='pointerup'&&(g.f?g.distance>21&&g.target+speed*.13>.31:g.distance>45)
  if(!g.f){if(commit)navigate(g.to);return}
  if(commit){save();if(linkedPage())history.replaceState(null,"","#page-"+(state.page+1))}
  g.f.returning=!commit
  settle(g.f,+commit,speed)
 }
 for(const name of ['pointerup','pointercancel','lostpointercapture'])book.addEventListener(name,release)
 book.addEventListener('click',e=>{if(performance.now()<suppressUntil){e.preventDefault();e.stopPropagation()}},true)
 book.addEventListener('dragstart',e=>e.preventDefault())
 return navigate
})()
