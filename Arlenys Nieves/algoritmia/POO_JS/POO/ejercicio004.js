let camara_fotografica={
   marca:{
  f:"canon", 
  b:"sony",
  x:"nikon",
  z:"panasonic",
  h:"olympus"
   }, 
   tamaño:{
 n:"9 x 6 x 3cm",
 l:"4 x 4 x 3cm",
 m:"13-15 x 10-12 x 7-8 cm",
   },
   pixeles_mpx:{
  s:"12 mpx",
  z:"200 mpx",
  g:" 33 mpx",
  v:"45 mpx",
  w:"61 mpx",
   }, 
   modelo_especifico:{
    v:"ZV-E10",
    x:"X100VI",
    n:"D3500",
    a:" Alpha 7 IV",
   },
    precio:{
   n:"4560000",
    },
 mostrar:function(){
   console.log(` la camara es de la marca : ${this.marca.h}`)
   console.log(`la camara tiene un tamaño de: ${this.tamaño.l} `)
   console.log(`la camara tiene unos ${this.pixeles_mpx.w}`)
   console.log(`el modelo especifico de la camara es : ${this.modelo_especifico.x}`)
    console.log(`la camara tieen un precio de : ${this.precio.n} cop`)
 }   
} 
camara_fotografica.mostrar()