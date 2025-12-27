class producto{
    constructor (nombre,precio,clave){
        this.nombre=nombre 
        this.precio=precio 
        this.clave=clave 
    } 
    condicion(){
        if(this.clave==="Amarillo"){ 
            var des=0.25
        } else if (this.clave==="Verde"){
            des=0.45
        } else{
            console.log("clave no valida :(")
        }
        var operacion=this.precio*des
        let resul=this.precio-operacion 
        return resul 
    }
    
       mostrar(){  
        const precioFinal = this.condicion();
        console.log(`nombre: ${this.nombre}`)
        console.log(`precio actual: ${this.precio}`)
        console.log(`clave : ${this.clave}`)
        console.log(` precio final : ${precioFinal}`)
       } 
} 
var product1=new producto("celular",600000,"Verde") 
product1.mostrar() 
var product2=new producto("nevera",1000000,"Amarillo") 
product2.mostrar()
var product3=new producto("chaqueta",180000,"Verde") 
product3.mostrar()
var product4=new producto("computador",3000000,"Amarillo") 
product4.mostrar() 