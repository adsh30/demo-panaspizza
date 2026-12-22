export function priceFormatter({locale,symbol}){
 const decimal=new Intl.NumberFormat(locale,{minimumFractionDigits:2,maximumFractionDigits:2})
 const whole=new Intl.NumberFormat(locale)
 return value=>value==null?'Consultar':symbol+(Number.isInteger(value)?whole:decimal).format(value)
}

export const cartKey=({id,cartVersion})=>id+':'+cartVersion

export function readCart(menu,raw){
 try{
  const entries=Object.entries(JSON.parse(raw))
  return Object.fromEntries(entries.filter(([key,n])=>{
   if(!/^\d+-\d+$/.test(key)||!Number.isSafeInteger(n)||n<1)return false
   const [group,item]=key.split('-')
   return Number.isFinite(menu[group]?.[1][item]?.[1])
  }))
 }catch{return {}}
}

export function summary(menu,cart){
 let count=0,total=0
 for(const [key,n] of Object.entries(cart)){
  const [group,id]=key.split('-')
  const price=menu[group]?.[1][id]?.[1]
  if(!Number.isInteger(n)||n<1||!Number.isFinite(price)) continue
  count+=n
  total+=Math.round(price*100)*n
 }
 return {count,total:total/100}
}
