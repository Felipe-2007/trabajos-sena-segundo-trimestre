/*Se necesita un sistema que calcula el salario semanal 
de n trabajadores, el cual depende de su puesto (licenciado, técnico 
y obrero), del turno (primero, segundo y tercero) y las horas
 trabajadas. Donde los del primer turno ganan $200 adicionales 
 a su salario, los del segundo $100 y los del tercero $300; 
 El obrero gana $30 por hora, el técnico $50 y el licenciado $100.
*/
const prompt=require("prompt-sync")()
const n="TURNO1",n2="TURNO2",n3="TURNO3" 
const r1="LICENCIADO",r2="TECNICO",r3="OBRERO"
for(var z=1;z<=3;z++){
    var puesto_trabajo=prompt("porfavor ingrese el puesto de trabajo del trabajador (licenciado,tecnico,obrero) : ").toLocaleUpperCase()
    var horas_trabajo=parseFloat(prompt("por favor ingrese cuantas horas de trabajo trabaja a la semana : "))
    var horas_extras=parseFloat(prompt("porfavor ingrese cuantas horas extra trabajo : "))
    var turno=prompt("porfavor ingrese el turno en el que trabaja (turno1,turno2,turno3) : " ).toLocaleUpperCase()
    let a=0
    let b=0
    if(puesto_trabajo===r1) a=100
    else if(puesto_trabajo===r2) a=50
    else if(puesto_trabajo===r3) a=30 
    else {
        console.log("puesto invalido")
        continue
    } if(turno===n) b=200 
     else if(turno===n2) b=100
     else if (turno===n3) b=300 
     else {
        console.log("turno inavalido vuelva a ingresarlo ")
     }  
      let c=(horas_trabajo*a)+(horas_extras*b)
        console.log("el salario semanal del trabajador " + z + " es de : $"+ c)
    }