// Un ciclo por destacado. Los pies avanzan en fases opuestas y se apoyan al señalar.
export function mountMascot(interval){
 const photo=document.querySelector('#photo')
 const add=document.querySelector('#add')
 const cover=document.querySelector('#cover')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const actor=document.createElement('i')
 actor.className='caminante'
 actor.setAttribute('aria-hidden','true')
 const leg=x=>`<g style="transform-origin:${x}px 65px">
  <path d="M${x} 65 q-4 12 0 24" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"/>
  <g transform="translate(${x} 89)">
   <path d="M5 -3 Q9 1 6 8 H-17 Q-22 4 -16 -1 Q-10 -6 -4 -4 Z" fill="white" stroke="currentColor" stroke-width="3"/>
   <path d="M-18 4 H6 M-9 -4 l2 4 M-5 -4 l2 4" stroke="currentColor" stroke-width="2"/>
  </g></g>`
 actor.innerHTML=`<svg viewBox="0 0 100 100">${leg(70)}${leg(54)}</svg><i class="cuerpo"></i><i class="flecha"></i>`
 add.append(actor)
 const [back,front]=actor.querySelectorAll('svg > g')
 const body=actor.querySelector('.cuerpo'),arrow=actor.querySelector('.flecha')
 const options={duration:interval,iterations:Infinity}
 let last
 function play(){
  last=photo.firstElementChild
  actor.classList.toggle('vaso',last.src.endsWith('/nestea.webp'))
  for(const animation of actor.getAnimations({subtree:true}))animation.cancel()
  if(reduced.matches||cover?.isConnected)return
  actor.animate([
   {offset:0,transform:'translateX(135%)',opacity:0},
   {offset:.04,transform:'translateX(105%)',opacity:1},
   {offset:.18,transform:'translateX(0)',opacity:1},
   {offset:.80,transform:'translateX(0)',opacity:1},
   {offset:.94,transform:'translateX(105%)',opacity:1},
   {offset:.98,transform:'translateX(135%)',opacity:0},
   {offset:1,transform:'translateX(135%)',opacity:0}
  ],options)
  const steps=[],stride=[],sway=[]
  for(const start of [0,.80]){
   for(let i=0;i<=36;i++){
    const offset=start+.18*i/36
    const angle=i*Math.PI/6
    const lift=Math.sin(angle)
    const swing=i===0||i===36?0:Math.cos(angle)*33
    const foot=side=>({offset,transform:`translateY(${-7*Math.max(0,side*lift)}px) rotate(${side*swing}deg)`})
    steps.push(foot(1))
    stride.push(foot(-1))
    sway.push({offset,transform:`translateY(${-4*Math.abs(lift)}%) rotate(${lift*5}deg)`})
   }
   if(start===0){
    for(const offset of [.19,.39,.59]){
     for(const [time,turn] of [[0,0],[.045,-11],[.08,-3],[.115,-9],[.16,0],[.18,2]]){
      sway.push({offset:offset+time,transform:`translateY(${turn*.25}%) rotate(${turn}deg)`,easing:'ease-in-out'})
     }
    }
   }
  }
  back.animate(steps,options)
  front.animate(stride,options)
  body.animate(sway,options)
  arrow.animate([0,.16,.19,.24,.30,.39,.44,.50,.59,.64,.70,.76,.8,1].map(offset=>({
   offset,opacity:offset<=.16||offset>=.8?0:1,
   transform:`translateX(${[.24,.44,.64].includes(offset)?-15:12}%)`,easing:'ease-in-out'
  })),options)
 }
 // Ignorar la eliminación de la foto saliente al terminar el giro.
 new MutationObserver(()=>{if(last!==photo.firstElementChild)play()}).observe(photo,{childList:true})
 cover?.addEventListener('click',play)
 reduced.addEventListener('change',play)
 play()
}
