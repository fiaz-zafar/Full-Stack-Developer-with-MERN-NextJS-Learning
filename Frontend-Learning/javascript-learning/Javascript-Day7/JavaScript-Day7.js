function sayHello(){
    console.log("hello,world");
}
sayHello();
function greeUser(name){
    console.log(`hello,${name}!`);
}
greeUser("john");
greeUser("deo");
function calAvg(a,b,c){
    let avg=(a+b+c)/3;
console.log(avg);
}
calAvg(10,20,30);
function sum(a,b){
    
    console.log("this will run")
    return a + b;
}

console.log("hell")
setTimeout(() => {
   console.log("this"); 
}, 1000);
console.log("welcom")

let result = sum (10 ,5)
console.log(result);
let tol= sum(12,12)
console.log(tol);

//d8
const student = {
    name: "fiz",
    engg1: 11,
    math1: 22,
    phy1: 22,
    gettavg(){
        let avg = (this.engg1 + this.phy1) / 3;
        console.log(`${this.name} got avg marks = ${avg}`);
    }
};
student.gettavg();

console.log("start");
try{
    console.log(unefined);
}catch(errr){
    console.log("an error");
}
console.log("end of program")

let a = 1
let b = 10

const sum1= (a,b)=> {
    console.log(sum1)
    return a+b;
};
const sum2= function(a,b){
    console.log(sum2);
    return a+ b;
}
const mul = (a,b) => a*b;
console.log(mul)