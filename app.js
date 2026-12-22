import {cartKey,priceFormatter,readCart,summary} from './core.js'

export function mountMenu(config,menu,slides){
  const $=s=>document.querySelector(s)
  const modal=$('dialog'), section=$('section'), nav=$('nav')
  const storage=cartKey(config)
  const money=priceFormatter(config)
  let cart={}, index=0, start, lastScroll=0
  try {cart=readCart(menu,localStorage.getItem(storage))} catch {}
  const pad=n=>String(n).padStart(2,'0')
  function button(text,fn,label=text){
   const b=document.createElement('button')
   b.textContent=text
   b.onclick=fn
   b.setAttribute('aria-label',label)
   return b
  }
  function refresh(){
   $('#order b').textContent=summary(menu,cart).count
   try{localStorage.setItem(storage,JSON.stringify(cart))}catch{}
  }
  function change(key,n){
   cart[key]=(cart[key]||0)+n
   if(cart[key]<=0)delete cart[key]
   refresh()
  }
  const photoButton=$('#photo')
  const orbit=config.transition==='orbit'
  const portrait=matchMedia('(max-width:760px) and (orientation:portrait)')
  const ease='cubic-bezier(.22,.75,.22,1)'
  function reveal(){
   const elements=document.querySelectorAll('#type,h1 span,main p')
   elements.forEach((el,i)=>{
    el.getAnimations().forEach(a=>a.cancel())
    el.animate([{opacity:0,transform:'translateY(12px)',clipPath:'inset(0 0 95%)'},
     {opacity:1,transform:'none',clipPath:'inset(0 0 0)'}],
     {duration:450,delay:65*i,easing:ease,fill:'backwards'})
   })
  }
  const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)')
  const photoPath=file=>new URL(file+'.webp',config.assets).href

  const waves=[...document.querySelectorAll('#open .waves path')]
  function rippleMenu(duration=0){
   waves.forEach((wave,i)=>{
    for(const animation of wave.getAnimations())animation.cancel()
    if(reducedMotion.matches)return
    const frames=peak=>[
     {opacity:0,transform:'translateY(0) scaleX(.55)'},
     {opacity:peak,transform:'translateY(2px) scaleX(.9)',offset:.42},
     {opacity:0,transform:'translateY(7px) scaleX(1.06)'}
    ]
    if(duration){
     wave.animate(frames(i ? .24 : .42),{duration:duration*.8,delay:i*duration*.2,easing:'ease-out'})
    }
    wave.animate(frames(i ? .16 : .26),{
     duration:3000,delay:duration+i*1100,iterations:Infinity,easing:'ease-in-out'
    })
   })
  }
  reducedMotion.addEventListener('change',()=>rippleMenu())
  rippleMenu()

  const autoplay=$('#autoplay')
  const cover=$('#cover')
  if(cover){
   const content=[...document.querySelectorAll('body>header,main,footer')]
   content.forEach(el=>el.inert=true)
   cover.onclick=()=>{
    cover.remove()
    content.forEach(el=>el.inert=false)
    if(orbit&&!reducedMotion.matches){
     reveal()
     photoButton.animate([{opacity:0,transform:'translateY(6%) scale(.8) rotate(14deg)'},{}],{duration:700,easing:ease})
    }
    scheduleSlide()
   }
  }
  const intervalMs=config.intervalMs
  let paused=!config.autoplay || reducedMotion.matches
  let timer
  function scheduleSlide(){
   clearTimeout(timer)
   if(paused || modal.open || document.hidden || cover?.isConnected)return
   timer=setTimeout(()=>show(index+1),intervalMs)
  }
  function setPaused(value){
   paused=value
   autoplay.setAttribute('aria-label',paused?'Reanudar carrusel':'Pausar carrusel')
   autoplay.querySelector('path').setAttribute('d',paused?'M4 2L14 8L4 14Z':'M3 2h4v12H3zM9 2h4v12H9z')
   $('main').setAttribute('aria-live',paused?'polite':'off')
   scheduleSlide()
  }
  autoplay.onclick=()=>setPaused(!paused)
  document.addEventListener('visibilitychange',scheduleSlide)
  modal.addEventListener('close',scheduleSlide)
  reducedMotion.addEventListener('change',()=>{if(reducedMotion.matches)setPaused(true)})
  // Evitar que cambie el producto entre pulsar y soltar Agregar.
  $('main').addEventListener('pointerdown',()=>clearTimeout(timer))
  for(const event of ['pointerup','pointercancel'])document.addEventListener(event,scheduleSlide)
  setPaused(paused)

  function switchPhoto(file,name,direction){
   const current=photoButton.firstElementChild
   const previous=photoButton.lastElementChild
   const reverse=previous!==current && previous.getAttribute('src')===photoPath(file)
   // Si se invierte el gesto, continuar desde la posición visible de cada foto.
   const fromCurrent=getComputedStyle(current).transform
   const fromPrevious=reverse && getComputedStyle(previous).transform
   const opacity=getComputedStyle(current).opacity
   const previousOpacity=reverse && getComputedStyle(previous).opacity
   const interrupted=current.getAnimations().length>0
   for(const image of photoButton.children){
    for(const animation of image.getAnimations())animation.cancel()
   }
   const incoming=current.cloneNode()
   incoming.src=photoPath(file)
   incoming.alt=name+' · Imagen ilustrativa'
   // Solo la imagen vigente participa en el zoom y en el próximo cambio.
   photoButton.replaceChildren(incoming)
   if(!direction || reducedMotion.matches)return
   current.classList.add('outgoing')
   current.setAttribute('aria-hidden','true')
   photoButton.append(current)
   if(orbit){
    // Dos posiciones de una rueda cuyo eje queda por debajo del plato.
    const duration=portrait.matches?1000:1120
    const timing={duration,easing:'cubic-bezier(.38,.03,.17,1)'}
    const radius=photoButton.clientWidth*1.48
    const pose=t=>({
     transform:`translateY(${radius}px) rotate(${t*43}deg) translateY(${-radius}px) scale(${1-.38*Math.abs(t)})`,
     opacity:1-Math.abs(t)**3
    })
    const outgoing=interrupted?[{transform:fromCurrent,opacity},pose(-direction)]:[pose(0),pose(-direction*.5),pose(-direction)]
    const exit=current.animate(outgoing,{...timing,fill:'forwards'})
    exit.onfinish=()=>current.remove()
    incoming.animate(reverse?[{transform:fromPrevious,opacity:previousOpacity},pose(0)]:[pose(direction),pose(direction*.5),pose(0)],timing)
    rippleMenu(duration)
    return
   }
   const travel={duration:820,easing:'cubic-bezier(.42,0,.18,1)'}
   rippleMenu(travel.duration)
   const distance=photoButton.clientWidth*1.2
   const side=sign=>({transform:'translateX('+sign*distance+'px) scale(.88) rotate('+sign*5+'deg)',opacity:0})
   const center={transform:getComputedStyle(incoming).transform}
   const exit=current.animate([{transform:fromCurrent},side(-direction)],{...travel,fill:'forwards'})
   exit.onfinish=()=>current.remove()
   incoming.animate([reverse?{transform:fromPrevious}:side(direction),center],travel)
  }

  function show(i){
   scheduleSlide()
   const direction=Math.sign(i-index)
   index=(i+slides.length)%slides.length
   const [g,id,photo,a,b]=slides[index]
   const [title,items]=menu[g], [name,price,detail,variant]=items[id]
   $('#type').textContent=title
   if(orbit){
    $('h1').replaceChildren(...[a,b].map(line=>{
     const span=document.createElement('span')
     span.textContent=line
     return span
    }))
   }else $('h1').replaceChildren(a,document.createElement('br'),b)
   $('main p').textContent=detail||name
   $('strong').textContent=variant?startingPrice(items,variant):money(price)
   switchPhoto(photo,variant?.name??name,direction)
   $('#controls small').textContent=pad(index+1)+' / '+pad(slides.length)
   for(const [j,el] of [...nav.children].entries())el.setAttribute('aria-current',j===g)
   // Desplazar solo las categorías, sin mover la página al cambiar de plato.
   const active=nav.children[g].getBoundingClientRect()
   const strip=nav.getBoundingClientRect()
   if(active.left<strip.left)nav.scrollLeft+=active.left-strip.left
   else if(active.right>strip.right)nav.scrollLeft+=active.right-strip.right
   document.querySelector('#add').setAttribute('aria-haspopup','dialog')
   $('#add').onclick=variant?()=>choose(g,variant):()=>{change(g+'-'+id,1); openCart()}
   if(!reducedMotion.matches){
    if(orbit)reveal()
    else $('#copy').animate([{opacity:0,transform:'translateY(18px)'},{}],350)
   }
  }
  function panel(title){
   clearTimeout(timer)
   $('h2').textContent=title
   section.replaceChildren()
   if(!modal.open) modal.showModal()
   section.scrollTop=0
  }
  function row(g,id,inCart=false){
   const [name,price,detail,variant]=menu[g][1][id], key=g+'-'+id
   const el=document.createElement('article')
   const item=document.createElement('div')
   const description=document.createElement('p')
   const amount=document.createElement('b')
   description.textContent=detail||''
   amount.textContent=money(price)
   if(variant && !inCart)item.append(variant.label)
   else item.append(name,description)
   el.append(item,amount)
   function update(n){
    change(key,n)
    if(inCart)openCart()
    else {
     el.replaceWith(row(g,id))
     section.lastElementChild.textContent='Mi pedido · '+money(summary(menu,cart).total)
    }
   }
   if(price!=null){
    if(cart[key])el.append(button('−',()=>update(-1),'Quitar '+name),String(cart[key]))
    el.append(button('+',()=>update(1),'Agregar '+name))
   }
   return el
  }
  function startingPrice(items,variant){
   const prices=items.filter(r=>r[3]?.name===variant.name).map(r=>r[1])
   return 'Desde '+money(Math.min(...prices))
  }
  function choose(group,variant){
   panel(variant.name)
   const [category,items]=menu[group]
   section.append(button('‹ '+category,()=>list(group)))
   if(config.notes?.[category])section.append(config.notes[category])
   items.forEach((item,id)=>{
    if(item[3]?.name===variant.name)section.append(row(group,id))
   })
   section.append(button('Mi pedido · '+money(summary(menu,cart).total),openCart))
  }
  function list(group){
   panel(menu[group][0])
   const [category,items]=menu[group]
   const banner=config.banners?.[category]
   if(banner){
    const img=new Image()
    img.src=new URL(banner,config.assets)
    img.alt=category
    $('h2').replaceChildren(img)
   }
   const tabs=document.createElement('nav')
   menu.forEach(([title],i)=>{
    const tab=button(title,()=>list(i))
    tab.setAttribute('aria-current',group===i)
    tabs.append(tab)
   })
   section.append(tabs)
   tabs.children[group].scrollIntoView({inline:'nearest',block:'nearest'})
   const note=config.notes?.[menu[group][0]]
   if(note)section.append(note)
   const seen=new Set()
   items.forEach(([, ,detail,variant],id)=>{
    if(!variant)return section.append(row(group,id))
    if(seen.has(variant.name))return
    seen.add(variant.name)
    const entry=document.createElement('article')
    const item=document.createElement('div')
    const description=document.createElement('p')
    description.textContent=detail||''
    item.append(variant.name,description)
    entry.append(item,startingPrice(items,variant),button('›',()=>choose(group,variant),'Elegir '+variant.name))
    section.append(entry)
   })
   section.append(button('Mi pedido · '+money(summary(menu,cart).total),openCart))
  }
  function openCart(){
   panel('Mi pedido')
   for(const key of Object.keys(cart)){
    const [g,id]=key.split('-')
    if(menu[g]?.[1][id])section.append(row(g,id,true))
   }
   const {count,total}=summary(menu,cart)
   if(count){
    const heading=document.createElement('h3')
    heading.textContent='Total · '+money(total)
    section.append(heading)
   }
   const message=document.createElement('p')
   message.textContent=count?config.orderMessage:'Tu pedido está vacío.'
   section.append(message)
   section.append(button('Ver menú',()=>list(slides[index][0])))
  }
  menu.forEach(([name],i)=>nav.append(button(name,()=>list(i))))
  $('#open').onclick=()=>list(slides[index][0])
  $('#order').onclick=openCart
  $('#zoom').onclick=()=>{
   panel($('main img').alt)
   section.append($('main img').cloneNode())
  }
  $('dialog header button').onclick=()=>modal.close()
  modal.onclick=e=>{if(e.target===modal)modal.close()}
  $('#prev').onclick=()=>show(index-1)
  $('#next').onclick=()=>show(index+1)
  const stage=$('main')
  if(orbit){
   // Aceptar el toque al soltar incluso si el carrusel sigue en movimiento.
   const add=$('#add')
   let tap
   add.ontouchstart=e=>{tap=e.touches.length===1?e.touches[0]:null}
   add.ontouchcancel=()=>{tap=null}
   add.addEventListener('touchend',e=>{
    const end=e.changedTouches[0]
    if(tap && e.cancelable && Math.hypot(end.clientX-tap.clientX,end.clientY-tap.clientY)<12){
     e.preventDefault()
     add.click()
    }
    tap=null
   },{passive:false})
  }
  stage.onclick=e=>{
   if(e.target.closest('.arrow,.actions') || modal.open) return
   show(index+1)
  }
  document.onkeydown=e=>{
   if(!cover?.isConnected&&!modal.open&&['ArrowRight','ArrowLeft'].includes(e.key))show(index+(e.key==='ArrowRight'?1:-1))
  }
  $('main').onwheel=e=>{
   if(!modal.open&&!e.ctrlKey&&Math.abs(e.deltaY)>16&&Date.now()-lastScroll>650){
    lastScroll=Date.now()
    show(index+Math.sign(e.deltaY))
   }
  }
  // Elegir un solo eje por gesto. Respetar el zoom y el scroll de los diálogos.
  stage.ontouchstart=e=>{
   start=e.touches.length===1 && !e.target.closest('.arrow,.actions') ? e.touches[0] : null
  }
  stage.ontouchcancel=()=>{start=null}
  stage.addEventListener('touchend',e=>{
   if(!start)return
   const end=e.changedTouches[0],dx=start.clientX-end.clientX,dy=start.clientY-end.clientY
   start=null
   const horizontal=Math.abs(dx)>Math.abs(dy)
   const delta=horizontal?dx:dy
   if(Math.abs(delta)>45 && (horizontal || (orbit && portrait.matches))){
    e.preventDefault()
    show(index+Math.sign(delta))
   }
  },{passive:false})
  refresh()
  show(0)
  // Precargar los destacados para que la siguiente foto esté lista al deslizar.
  for(const [, ,file] of slides.slice(1)){
   const preview=new Image()
   preview.fetchPriority='low'
   preview.src=photoPath(file)
  }
}
