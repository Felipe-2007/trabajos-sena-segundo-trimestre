const prompt=require("prompt-sync")()
class persona { 
    constructor(name,edad,Id){ 
    this.name=name
    this.edad=edad
   this.Id=Id
    }
mostrar (){
   return console.log(` nombre : ${this.name}, edad : ${this.edad},  Id: ${this.Id}`)
    
}} 
 const person1=new persona("felipe",18,101991250)
person1.mostrar() 
const person2=new persona("juan",23,4320347)
person2.mostrar() 
const person3=new persona("diego",29, 432034376327634247)
person3.mostrar() 
