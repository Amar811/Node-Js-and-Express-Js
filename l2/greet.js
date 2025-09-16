// Module is a piece of code that is independent and reusable

function greet(){
   console.log("helllo amar learning node js");
}

function sub(a,b){
    return res=a>b?a-b:b-a;
}

// module.exports = greet;

module.exports = {
    greet,
    sub
}