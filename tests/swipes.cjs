// Run with Node and Playwright installed. The browser uses an isolated local file.
const {chromium}=require('playwright')
const {pathToFileURL}=require('node:url')
const assert=require('node:assert/strict')
;(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH})
 try{
 for(const [width,height,step] of [[390,844,1],[820,1180,1],[1180,820,2]]){
  const page=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  await page.goto(pathToFileURL(process.cwd()+'/index.html').href+'#page-7')
  const result=await page.evaluate(async stride=>{
   const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms))
   const reader=document.querySelector('#book')
   const current=()=>parseInt(document.querySelector('#num').textContent,10)
   const pages=[current()]
   async function swipe(dx,dy=3,cancel=false){
    const target=reader.querySelector('#sheet .banner')||reader.querySelector('#sheet .paper')
    const box=target.getBoundingClientRect()
    const fire=(type,p)=>{
     const finger=new Touch({identifier:7,target,clientX:box.x+box.width/2+dx*p,clientY:box.y+box.height/2+dy*p})
     target.dispatchEvent(new TouchEvent(type,{bubbles:true,cancelable:true,changedTouches:[finger],touches:type==='touchmove'||type==='touchstart'?[finger]:[]}))
    }
    fire('touchstart',0)
    fire('touchmove',.6)
    await wait(24)
    fire(cancel?'touchcancel':'touchend',1)
    await wait(65)
   }
   for(const direction of [1,-1]){
    for(let j=0;j<12/stride;j++){
     await swipe(-115*direction)
     // Every new gesture begins before the previous spring has settled.
     if(!reader.querySelector('.turnStage'))break
    }
    await wait(1100)
    pages.push(current())
   }
   await swipe(-100,3,true)
   await swipe(3,100)
   await swipe(-13)
   await wait(900)
   pages.push(current())
   return pages
  },step)
  console.log(width,result,errors)
  assert.deepEqual(errors,[])
  assert.deepEqual(result,[7,19,7,7])
  await page.close()
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
