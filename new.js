const prompt = require("prompt-sync")()
let age = prompt("enter your age")
age = Number.parseInt(age)
if(age<18){
    console.log("you cannot drive")
}
else if(age>18){
    console.log("you can drive")
}
else{
    console.log("you are a kido")
}