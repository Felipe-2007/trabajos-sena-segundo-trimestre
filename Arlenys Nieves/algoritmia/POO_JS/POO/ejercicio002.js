let lapiz={
marca:{
l:"fabercastell",
},
color:{
n:"negro",
},
tamaño:{
l:"20cm",
a:"10cm",
},
dureza:{
k:"4H",
b:"6B",
e:"7HB",
},
peso:{
j:"6g",
m:"7g",
z:"3g",
},
mostrar:function(){
  console.log(`la marca del lapiz es: ${this.marca.l}  `)
    console.log(`el color del lapiz es: ${this.color.n}   `)
    console.log(`el lapiz tiene un largo de: ${this.tamaño.l}   `)
     console.log(`el lapiz un ancho de: ${this.tamaño.a}   `)
     console.log(`el lapiz tiene una dureza de: ${this.dureza.k}  `)
      console.log(`el lapiz tiene un peso de: ${this.peso.m}   `)
}
} 
lapiz.mostrar()