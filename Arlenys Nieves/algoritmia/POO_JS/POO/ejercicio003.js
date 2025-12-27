let Tv={
 marca:{
b:"samsung",
n:"challenger",
m:"sony",
x:"LG",
 },
 tamaño:{
   w:"75pulg"
 },
 year:{
j:2024,
h:2019,
m:2025,

 }, 
 frecuencia_de_actualizacion : {
v:"60Hz",
q:"120Hz",
o:"80HZ"
 },
 Potencia_de_audio:{
b:"200W",
a:"600W",
c:"300W",
 },
mostrar:function(){
    console.log(` la marca del televisor es : ${this.marca.m}`)
    console.log(`el tamaño del televisor es de : ${this.tamaño.w}`)
    console.log(`el año en el que el televisor se fabrico fue en: ${this.year.j}`)
    console.log(`la frecuencia de actualizacion del televisor es de : ${this.frecuencia_de_actualizacion.q}`)
    console.log(`la potencia de audio del teelvisor es de : ${this.Potencia_de_audio.c}`)
}
}
Tv.mostrar()