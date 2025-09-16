//function statement
function greet(){
    console.log("amar");
}
greet();

// function are first class
function logGreeting(fn){
    fn();
}
logGreeting(greet);

// function expression
var greetMe = function(){
    console.log("hello amar");
};
greetMe();

// use function expression on the fly
logGreeting(function(){
    console.log("hello amar from on the fly");
});