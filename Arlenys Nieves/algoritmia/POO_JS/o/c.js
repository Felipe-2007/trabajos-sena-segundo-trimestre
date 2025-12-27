const prompt=require("prompt-sync")()
var a=prompt("ingrese su nombre : ")
  var b=prompt("ingrese su edad : ")
  var c=prompt("ingrese su identificacion : ")
class persona { 
    constructor(name,edad,Id){ 
    this.name=name
    this.edad=edad
   this.Id=Id
    }
mostrar (){
   return console.log(this.name,this.edad,this.Id)
    
}}
 const person1=new persona(a,b,c)
person1.mostrar()
