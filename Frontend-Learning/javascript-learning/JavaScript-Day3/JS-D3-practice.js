// if statement
const driver= 23;
if (driver>=13){
    console.log("eligible to drive")
}
//else if statement
let score= 50;
if (score >=100){
    console.log("A+");
}else if(score >= 50){
    console.log("B+");
}else if (score >=0){
    console.log("C+");
}
//Else Statement
const temp = 15;
if (temp> 30){
    console.log("its hot");
}else if (temp > 20){
    console.log("its warm")
} else {
    console.log("its cold")
}
//Nested Conditions Statement
const marks = 85;
if (marks >= 33){
    if (marks >= 80){
        console.log("outstanding")
    }else {
        console.log("pass")
    }
}else {
    console.log("better luck next time")
}
//logical Operator
const age= 25;
let hasLincense = true;
//Usding AND 
if (age >=18 && hasLincense){
    console.log("can drive");
}
//using OR
const isWeekend = true;
const isHoliday =false;
if(isWeekend || isHoliday){
    console.log("time to relax")
}
//using NOT
let isRaining= false;
if(!isRaining){
    console.log("Lets go outside");
}
//Switch Statement
let signal = "yellow";
switch(signal){
    case "red":
        console.log("stop");
        break ;
        case "yellow":
            console.log("caution");
            break;
            case "green":
                console.log("go")
                break;
                default :
                console.log("invalid signal")
}
//User Interaction : Alert
alert("the file was deleted!");
let result = "A+"
alert(`your Grade is ${result}`);
alert("Welcome to JavaScript")
//PROMPT
let userName = prompt("what is your name?");
console.log(userName);
let age1 = prompt ("how old are you?")
console.log("you are "+ age +" years old")
//Practice Assignment
const num=50;
if(num % 10 === 0 ){
    console.log("good");
}else {
    console.log("bad");
}
let name = prompt("enter your name:");
let age2 = prompt("enter your age:");
alert(`${name} is ${age} years old.`);

let quarter = 2;
switch (quarter){
    case 1:
        console.log("january,february,march");
        break;
        case 2:
            console.log("april,may,june")
            break;
            case 3:
                console.log("July, August, September");
    break;
  case 4:
    console.log("October, November, December");
    break;
  default:
    console.log("Invalid quarter! Enter a number between 1 and 4.");
}

let str = "apple";
if ((str[0]==="A" || str[0]==="a") && str.lenght >5){
    console.log("golden string")
}else{
    console.log("not a golden string");
}
let a = 12;
let b = 45;
let c = 27;

if (a >= b && a >= c) {
  console.log(`${a} is the largest`);
} else if (b >= a && b >= c) {
  console.log(`${b} is the largest`);
} else {
  console.log(`${c} is the largest`);
}