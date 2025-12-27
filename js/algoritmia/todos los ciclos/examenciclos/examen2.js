//#1 algoritmo que muestre la tablade multiplicar de un # 
const prompt=require("prompt-sync")()
let question=prompt("desea empezar el proceso? :  ").toLocaleUpperCase()  
while(question==="SI"){
for(let f=1;f<=10;f++){
    console.log(6+ " * " +f+ "= " + (6*f)) 

}

 question=prompt("desea empezar el proceso? :  ").toLocaleUpperCase()  
}
