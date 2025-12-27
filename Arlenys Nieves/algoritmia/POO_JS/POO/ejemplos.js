let estudiante={ 
nombre:"felipe", 
edad:18,

calificacione:{
algoritmia:48,
comunicative_english:45,
POO:50, 
}, 
series_favoritas:{
 dramaverse:"campamento desventura",
 anime:"my hero academy ", 
 glicht_productions:"digital circus ",
 web_rusa: " metal family ", 
 vivezepop: " hazbeen hotel", 

},
 hello:function(){
    console.log(`hola , soy  ${this.nombre}   y tengo ${this.edad}   años`);  
    console.log( ` mi serie favorita de tele realidad es : ${estudiante.series_favoritas.dramaverse} `);
} 
}  
estudiante.hello() 