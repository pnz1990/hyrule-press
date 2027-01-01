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
   layer(strip,'glaze')
   return strip
  })
  return {leaf,bands}
 }
 // Sample the continuous surface normal across the sheet, independently of
 // the DOM strips. A broad overhead source lights both faces of the paper.
 function paperLight(f,slope,axis,root,total,t,lift){
  const {d,w,h,one}=f
  const light=new THREE.Vector3(-.64,-.38,.78).normalize()
  const normal=new THREE.Vector3(),eye=new THREE.Vector3(),half=new THREE.Vector3()
  const span=Math.abs(slope)*h/w,stops=[],shadows=[]
  for(let i=0;i<=48;i++){
   const u=i/48
   const across=clamp((u*(1+span)-span)/(1-span))
   const angle=Math.min(pi,total*t+lift*(one?1.46:1.85)*(across-.5))
   normal.set(0,0,1).applyAxisAngle(axis,-d*(angle-root)).applyAxisAngle(yAxis,-d*root)
   eye.set(-d*w*u*Math.cos(angle),0,(one?1500:2200)-w*u*Math.sin(angle)).normalize()
   if(normal.dot(eye)<0)normal.negate()
   half.copy(eye).add(light).normalize()
   const diffuse=clamp(normal.dot(light))
   const specular=Math.pow(clamp(normal.dot(half)),26)
   const grazing=1-clamp(normal.dot(eye))
   const shade=lift*(.235*(1-diffuse)+.11*grazing*grazing)
   const gloss=lift*.27*specular
   stops.push('rgba(255,250,227,'+gloss.toFixed(4)+')')
   shadows.push('rgba(46,30,16,'+shade.toFixed(4)+')')
  }
  const direction=Math.atan2(d,slope)+'rad,'
  return 'linear-gradient('+direction+stops.join(',')+'),linear-gradient('+direction+shadows.join(',')+')'
 }
 const yAxis=new THREE.Vector3(0,1,0)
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
  leaf.style.setProperty('--light',lift>.001?paperLight(f,slope,axis,root,total,t,lift):'none')
  let angle=root
  for(let k=0;k<bands.length;k++){
   const strip=bands[k],u=(k+.5)/bands.length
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
 function finish(){
  cancelAnimationFrame(raf)
  if(!flight)return
  const f=flight;flight=null
  if(f.drag)sheet.style.opacity=''
  f.stage.remove()
  book.classList.remove('turning')
 }
 function start(n,id,drag=false,instant=false){
  finish()
  drawer.close()
  const old=base(),one=mq.matches,size=one?1:2
  const previous=[...sheet.children],w=book.clientWidth/size
  const destination=Math.max(0,Math.min(N-1,n))
  const dest=destination-destination%size,d=Math.sign(dest-old)
  if(!drag){
   state.page=destination
   rememberPage()
   render()
  }
  if(id){
   let el=sheet.querySelector('[data-id="'+id+'"]')
   if(el){el.classList.add('hit');let box=el.closest('.story');box.scrollTop=el.offsetTop-box.offsetTop-40}
  }
  if(!d||instant||reduce.matches||!window.THREE||!w)return
  const stage=layer(book,'turnStage'+(one?' single':''))
  stage.inert=true;stage.setAttribute('aria-hidden','true')
  book.classList.add('turning')
  // Leave the live touch target attached until the gesture settles.
  // Reparenting a touched element can interrupt its event stream on iOS.
  const under=drag?layer(stage,'stationary'):sheet
  const stack=layer(stage,'stationary')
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
  if(drag){
   for(let k=0;k<size;k++)under.append(sample(dest+k))
   sheet.style.opacity='0'
  }
  if(!one){
   const fixed=drag?copyPage(previous[1-side],stack):previous[1-side]
   if(!drag)stack.append(fixed)
   fixed.style.marginLeft=side?'0':'50%'
  }
  for(let k=0;k<num;k++){
   const page=old+d*size*Math.round(k*distance/num)
   const front=k?sample(page+side):previous[side]
   const back=one?null:k===num-1?under.children[1-side]:sample(page+d*size+1-side)
   leaves.push(makeLeaf(stage,front,back,d,one,num===1?10:4))
  }
  flight={stage,leaves,shadow,w,h:book.clientHeight,d,one,drag,destination,delay:.34,value:0,tilt:.65}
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
     finish();return
   }
   paint(f,clamp(f.value),f.tilt)
   raf=requestAnimationFrame(tick)
  }
  raf=requestAnimationFrame(tick)
 }
 function navigate(n,id,instant){
  if(gesture?.f)finish()
  gesture=null
  const f=start(n,id,false,instant)
  if(f){paint(f,0,f.tilt);settle(f,1)}
 }
 function rememberPage(){
  save()
  if(linkedPage())history.replaceState(null,'','#page-'+(state.page+1))
 }
 function begin(point,e,id,touch){
  if(gesture||e.target.closest('input:not([type=checkbox]),select,textarea'))return
  if(flight)finish()
  const rect=book.getBoundingClientRect()
  gesture={x:point.clientX,y:point.clientY,last:point.clientX,at:e.timeStamp,
   v:0,id,touch,grab:2*(point.clientY-rect.top)/rect.height-1}
 }
 function move(point,e){
  const g=gesture
  const dx=point.clientX-g.x,dy=point.clientY-g.y
  if(!g.d){
   if(Math.max(Math.abs(dx),Math.abs(dy))<9)return
   if(Math.abs(dy)>Math.abs(dx)*1.25){gesture=null;return}
   if(Math.abs(dx)<Math.abs(dy))return
   g.d=-Math.sign(dx)
   g.to=base()+g.d*(mq.matches?1:2)
   if(g.to<0||g.to>=N){gesture=null;return}
   if(!g.touch&&book.hasPointerCapture?.(g.id)===false&&book.setPointerCapture){
    try{book.setPointerCapture(g.id)}catch{} // Window listeners also follow uncaptured drags.
   }
   if(!reduce.matches&&window.THREE){
    g.f=start(g.to,null,true)
    if(g.f)paint(g.f,0,g.grab)
   }
  }
  if(e.cancelable)e.preventDefault()
  g.distance=-g.d*dx
  const dt=e.timeStamp-g.at
  if(dt>0&&point.clientX!==g.last){
   g.v=.35*g.v-.65*g.d*(point.clientX-g.last)/Math.max(5,dt)
   g.last=point.clientX;g.at=e.timeStamp
  }
  if(!g.f)return
  const f=g.f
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
 }
 function release(point,e,cancel=false){
  const g=gesture
  if(!g)return
  // A short flick may deliver its only substantial displacement on touchend.
  if(!cancel&&!g.d)move(point,e)
  if(gesture!==g)return
  gesture=null
  if(!g.d)return
  suppressUntil=performance.now()+240
  const distance=cancel?0:g.d*(g.x-point.clientX)
  const speed=e.timeStamp-g.at>100?0:g.v
  const width=g.f?.w||book.clientWidth/(mq.matches?1:2)
  const commit=!cancel&&(distance>=Math.min(68,width*.15)||distance>=27&&speed>.32)
  if(!g.f){if(commit)navigate(g.to);return}
  // The next touch may start before the spring settles. Mount the destination
  // now, behind the animated copy, so finishing cannot detach its touch target.
  if(commit){state.page=g.to;rememberPage();render()}
  settle(g.f,+commit,Math.max(-3,Math.min(speed*1000/width,3)))
 }
 // Use one input stream per gesture. Native touch avoids implicit pointer
 // capture transfers from buttons, SVG pins and images on mobile browsers.
 const nativeTouch='ontouchstart' in window
 book.addEventListener('touchstart',e=>{
  if(e.touches.length!==1){release(null,e,true);return}
  // Recover if the OS interrupted a previous touch without delivering its end.
  if(gesture){if(gesture.f)finish();gesture=null}
  const p=e.touches[0]
  begin(p,e,p.identifier,true)
 },{passive:true})
 function finger(list){return Array.from(list).find(t=>t.identifier===gesture.id)}
 book.addEventListener('touchmove',e=>{
  if(!gesture?.touch)return
  if(e.touches.length!==1){release(null,e,true);return}
  const p=finger(e.touches)
  if(p)move(p,e)
 },{passive:false})
 book.addEventListener('touchend',e=>{
  if(!gesture?.touch)return
  const p=finger(e.changedTouches)
  if(p)release(p,e)
 },{passive:false})
 book.addEventListener('touchcancel',e=>{if(gesture?.touch)release(null,e,true)})
 book.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0||nativeTouch&&e.pointerType==='touch')return
  begin(e,e,e.pointerId,false)
 })
 const matches=e=>gesture&&!gesture.touch&&gesture.id===e.pointerId
 window.addEventListener('pointermove',e=>{if(matches(e))move(e,e)})
 window.addEventListener('pointerup',e=>{if(matches(e))release(e,e)})
 window.addEventListener('pointercancel',e=>{if(matches(e))release(null,e,true)})
 window.addEventListener('blur',e=>release(null,e,true))
 book.addEventListener('click',e=>{if(performance.now()<suppressUntil&&e.detail){e.preventDefault();e.stopPropagation()}},true)
 book.addEventListener('dragstart',e=>e.preventDefault())
 return navigate
})()
