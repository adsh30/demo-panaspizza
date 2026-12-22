// Precios del PDF en orden familiar, grande, mediana y pequeña.
export const pizzas=[
 ['Margarita','Orégano.',16,15.5,13.5,10],
 ['Tradicional','Jamón y orégano.',18,16,14.5,10.5],
 ['Vegetariana','Maíz, pimentón, cebolla, champiñones, aceitunas negras y orégano.',21,19,18,12],
 ['Pepperoni','Mucho pepperoni y orégano.',20.5,19,16.5,11.5],
 ['Full Pana','Pepperoni, salchicha, calabresa, jamón ahumado y orégano.',26,22,17.5,12.5],
 ['Súper','Jamón, tocineta, pepperoni, aceitunas negras, champiñones, cebolla, maíz, pimentón y orégano.',25.5,21.5,19.5,13],
 ['Parrisha','Pollo y carne a la parrilla con topping de papas fritas.',29,24.5,21,13],
 ['Pollo y Bacon','Pollo a la BBQ, tocineta, pimentón y cebolla.',26,23,19.5,13],
 ['Puttanesca','Anchoas, cebolla, aceitunas negras y pimentón.',23,21,17.5,12],
 ['Pomodoro','Tomates confitados, aceitunas negras, tocineta, pesto y orégano.',24,21,19,12.5],
 ['Primavera','Tocineta, jamón, maíz y orégano.',21.5,19.5,17.5,12],
 ['Bacon','Pepperoni, jamón, tocineta y orégano.',25,21,18.5,13],
 ['Hawaiana','Jamón y piña.',19,17.5,15.5,11],
 ['Gustossa','Tocineta, aceitunas negras, maíz y orégano.',21.5,19.5,17.5,12],
 ['Pana Suprema','Salchicha italiana, pepperoni, jamón, cebolla, pimentón, aceitunas negras y orégano.',29,24.5,21,13],
 ['Meat Suprema','Pepperoni, salchicha italiana, chorizo, carne, tocineta y orégano.',29,24.5,21,13],
 ['Full Doble','Dos estaciones de pepperoni y dos de jamón y tocineta, con una generosa porción de maíz.',23,21],
 ['Sweet Pepperoni','Pepperoni con miel spicy o piña en almíbar.',21.5,20.5,17.5,11.5],
 ['4 Estaciones','Maíz y un ingrediente cada dos porciones. Elige entre tocineta, jamón, pepperoni, aceitunas negras, champiñón, salchicha, calabresa, pimentón, cebolla, tomate con pesto y jamón ahumado.',23,21]
]
const pastas=[
 ['Carbonara',8.5,'Salsa cremosa con tocineta.'],
 ['Bologna',8,'Salsa de la casa a base de tomates y carne picada.'],
 ['Bicolor',8.5,'Combina dos salsas en tu pasta.'],
 ['Alfredo con maíz',10.5,'Salsa cremosa con tocineta, pollo y maíz.'],
 ['Pesto',8,'Albahaca, piñones, ajo y aceite de oliva.'],
 ['Tricolor',8.5,'Carbonara, pesto y Bologna.'],
 ['Napolitana',6.5,'Salsa napolitana de la casa, albahaca y queso parmesano.'],
 ['Cremosa de camarones',13.5,'Crema de leche, tocineta, maíz y camarones.'],
 ['Mac and cheese + tocineta',8.5,'Pasta cremosa con queso cheddar fundido y trozos de tocineta.'],
 ['Roja italiana',8,'Salchicha italiana, pimentón y cebolla en salsa napolitana.']
]
function variants(name,detail,options){
 return options.map(([label,price])=>[name+' · '+label,price,detail,{name,label}])
}
const sizes=['Familiar','Grande','Mediana','Pequeña']
const pizzaRows=pizzas.flatMap(([name,detail,...prices])=>variants(name,
 'Salsa especial, mozzarella. '+detail,prices.map((price,i)=>[sizes[i],price]).reverse()))
const pastaRows=pastas.flatMap(([name,price,detail])=>variants(name,detail,
 [['Plumita',price],['Vermicelli',price],['Linguini',price+0.5]]))
export const menu=[
 ['Pizzas',pizzaRows],
 ['Pastas',pastaRows],
 ['Pasticho',variants('Pasticho de la casa','Láminas de pasta, carne Bologna, bechamel, jamón, mozzarella y parmesano gratinado.',[['300 g',7.5],['500 g',11],['800 g',15.5]])],
 ['Entradas',[['Tequeños',6],['Papas fritas',3],['Bruschettas',5],['Papas Bacon & Cheese',5.5],['Nuggets de pollo',8],['Salchipapas',8],['Salsa pesto',1],['Salsa napolitana',1],['Mantequilla de ajo',1]]],
 ['Combos',[['Combo Grande',30,'Una Tradicional grande, una Margarita grande y Pepsi de 1,5 L.'],['Combo Familiar',34,'Una Pepperoni familiar, una Tradicional familiar y bebida de 1,5 L.'],['Promo Alpha',38,'Una 4 Estaciones o Full Doble, una Pepperoni familiar y bebida de 1,5 L.']]],
 ['Infantil',[['Margarita · 8″',7.5],['Tradicional · 8″',8],['Pepperoni · 8″',8],['Vegetariana · 8″',8]]],
 ['Bebidas',[['Nestea',2],['Nestea para llevar',2.5],['Agua mineral',1],['Coctelitos',2],...variants('Refresco','',[['335 ml',1.5],['1 L',2.5],['1,5 L',3],['2 L',3.5]])]],
 ['Bordes',[['Borde de queso',null,'$6,00 / $4,50'],['Borde de jamón y queso',null,'$7,00 / $5,50']]],
 ['Extras de pizza',[['Chorizo',2],['Topping de papas fritas',2],['Jamón',1.5],['Pepperoni',3],['Tocineta',3],['Maíz',1],['Piña',2],['Aceitunas negras',1],['Calabresa',1.5],['Queso',1.5],['Cebolla y pimentón',0.5],['Carne',3],['Salchicha italiana',2],['Mantequilla de ajo',1],['Salchicha',1],['Anchoas',2],['Champiñón',1],['Salsa de queso',0.8],['Pesto',1],['Jamón ahumado',2.5],['Pollo',3]]],
 ['Extras de pasta',[['Tocineta',1.5],['Parmesano',1],['Maíz',0.5],['Pollo',1.5],['Champiñones',1],['Aceitunas',0.5],['Pan de ajo',1],['Camarones',2],['Salchicha italiana',1.5],['Pesto para pasticho',1]]]
]
function featured(group,name,file,a,b){
 return [group,menu[group][1].findIndex(row=>(row[3]?.name??row[0])===name),file,a,b]
}
export const slides=[
 featured(0,'Pepperoni','pepperoni','Pizza','Pepperoni'),
 featured(1,'Carbonara','carbonara','Pasta','Carbonara'),
 featured(2,'Pasticho de la casa','pasticho','Pasticho','de la casa'),
 featured(0,'Súper','super','Pizza','Súper'),
 featured(3,'Tequeños','tequenos','Tequeños','Panas'),
 featured(1,'Pesto','pesto','Pasta','al pesto'),
 featured(0,'Margarita','margarita','Pizza','Margarita'),
 featured(6,'Nestea','nestea','Nestea','frío')
]
