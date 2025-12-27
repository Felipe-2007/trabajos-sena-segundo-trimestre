let cuaderno={
 marcar_cuaderno_como:{
   m:"matematicas", 
   e:"español",
   i:"ingles",
   f:"filosofia",
   a:"algoritmia",
 }, 
 n_de_hojas:{
c:100,
a:50,
b:80,
 },
 
marca:{
m:"matel",
n:"norma",
s:"scribe",
},
uso:{
 c:"colegio",
 u:"univerisdad",
 s:"sena",
 S:"smart",
},
mostrar:function(){
console.log(`su cuaderno es para ${this.marcar_cuaderno_como.e} `)
console.log(`su cuaderno tiene ${this.n_de_hojas.c} hojas `)
console.log(`su cuaderno es de la marca  ${this.marca.s} `) 
console.log(`usted usa este cuaderno para la(el) ${this.uso.s} `) 
}
}
cuaderno.mostrar() 