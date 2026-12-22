export default {
  id:'panas-pizza',cartVersion:1,engine:'1.2.0',version:'1.2.0',transition:'orbit',
  name:'Panas Delivery Pizza',subtitle:'El menú más pana',
  background:'#f8f6ef',locale:'es-VE',symbol:'$',
  autoplay:true,intervalMs:10_000,
  assets:new URL('./',import.meta.url),
  cover:'portada.jpg',
  banners:{Bebidas:'bebidas.jpg',Pastas:'pastas.jpg',Pasticho:'pasticho.jpg'},
  notes:{
    Pizzas:'Elige el tamaño de tu pizza. Los bordes y extras se agregan por separado.',
    Pastas:'Porción de 32 oz. Plumita o vermicelli incluidos. Linguini suma $0,50.',
    Infantil:'Pizzas de 8 pulgadas.',
    Bordes:'La carta indica dos precios por borde. Confirma con el local cuál corresponde al tamaño de tu pizza.',
    'Extras de pizza':'Agrega una porción por cada extra que quieras incluir.',
    'Extras de pasta':'El extra de pesto corresponde al pasticho.'
  },
  orderMessage:'Muestra tu selección al personal y confirma las combinaciones y extras.'
}
