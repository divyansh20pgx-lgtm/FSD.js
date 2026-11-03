// function greetings(name) {
//     return `Hello, ${name}!`;
// }
// console.log(greetings("World"));
// const data=(msg)=>{
//     return `Hello, ${msg}!`;
// }
// data("World");
// console.log(data("World"));

function selectlanguage(lang){
    let data;

    if(lang==="javascript"){
       function jscompiler(){
        return ("hey ,javascript compiler")
         data= jscompiler();
        }
    }
    else if(lang==="python"){
       function pycompiler(){
        return ("hey ,python compiler")
            data= pycompiler();
    }
}
return data
}
console.log(selectlanguage("javascript"));
