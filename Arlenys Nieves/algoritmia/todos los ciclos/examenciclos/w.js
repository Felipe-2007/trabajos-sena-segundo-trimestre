const prompt=require("prompt-sync")()
let question=prompt("desea continuar con el proceso? : " ).toLocaleUpperCase()
while(question==="SI"){
    for(a=1;a<=80000;a++){
        for(b=1;b<=10;b++){
            console.log(a+ " * " +b+ "= " + (a*b))
        }
    } 
    question=prompt("desea continuar con el proceso? : " ).toLocaleUpperCase()
}