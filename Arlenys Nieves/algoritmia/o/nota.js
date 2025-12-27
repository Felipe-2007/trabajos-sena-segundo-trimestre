class estudiante{
    constructor (nombre,nota1,nota2,nota3){
        this.nombre=nombre 
        this.nota1=nota1
        this.nota2=nota2
        this.nota3=nota3
    } 
    promedio(){
        var operacion=this.nota1+this.nota2+this.nota3
        var resul=operacion/3  
        return resul
    } 
    mostrar(){ 
        let nota_final=this.promedio()
        console.log(`estudiante : ${this.nombre}`)
        console.log(`nota 1 : ${this.nota1}`)
        console.log(`nota 2 : ${this.nota2}`)
        console.log(`nota 3 : ${this.nota3}`)
        console.log(` promedio final : ${nota_final}`) 
    }
} 
var product1=new estudiante("Felipe",50,40,35) 
product1.mostrar() 
var product2=new estudiante("Juan",30,45,43) 
product2.mostrar()
var product3=new estudiante("Sara",24,45,31) 
product3.mostrar()
var product4=new estudiante("Sebastian",40,40,50) 
product4.mostrar() 