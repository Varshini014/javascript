//promt
let weight = prompt("What is your weight");
console.log("your weight is" + weight + "kg"); // alert insted of console.log when running have to run in chrome



//template litterals
let name = "varshini";
console.log(`na tha da ${name} S`);

//functions without parameter
function billa() {  //function name
    console.log("I am back")

}
billa();

//function with parameter
function sum(a, b) {
    console.log(a + b)
}
sum(34, 78); // arguments 
sum(67, 98);
//console.log(sum(39, 45, 74));
sum(23, 56, 89);

function sum1(a, b, c) {
    return (a + b + c);
}
console.log(sum1(10, 20, 30));



//default parameter

function manadu(hero = "simbu") {
    console.log(hero);

}
manadu();

function favsong(song) {
    console.log(`My favourite song is ${song}`);

}
favsong("chinna chinna aasai");


// get element by id
function revealname() {
    document.getElementById("myname").innerText = "My name is varshini"
}
//function weight() {
//  document.getElementById("weight").innerText = console.log(`your weight is ${weight}`);
//}