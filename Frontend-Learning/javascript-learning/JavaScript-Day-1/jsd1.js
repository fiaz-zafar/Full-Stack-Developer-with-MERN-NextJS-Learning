let num1=1;
let num2=2;
let firstname="fiaz";
let lastname="zafar";
let isStudent=true
isStudent=false
let score=null;
let scene;
let username=firstname + " " + lastname;
let result=num1 + num2;
let distance = 15.15
let temprature= "10c"
console.log(distance)
console.log(scene);
console.log(temprature);
console.log(isStudent);
console.log(firstname);
console.log(lastname);
console.log(username);
console.log(score);
console.log(result);
console.log(typeof username);
console.log(typeof score)
console.log(typeof scene);
console.log(typeof result);
console.log(typeof isStudent);
console.log(typeof num1);
console.log(typeof firstname);
console.log(typeof temprature);
console.log(typeof distance);

//artimatic operations
let num = 1 + 3 //ADD
console.log(num);
let num3 = 10* 4; //MUL
console.log(num3);
let number = 1 % 10; //MODULO ( REMAINDER)
console.log(number);
let num4 = 20 - 10;// SUB
console.log(num4);
let num5 = 20 / 4;//DIVISION
console.log(num5);
let num6= 2 ** 2 ;//EXPONENTIAL 2
console.log(num6);

//NAN (Not a Number)

//console o/p
NaN +1 //NaN
NaN * 2 //NaN
0 /0 //NaN
console.log(typeof NaN);

//checking for NaN
isNaN(NaN) //true
Number.isNaN(NaN) //true
isNaN(1); //FALSE
isNaN("hello"); //true

//Operation Precedence
 let number1 = ((5*4)/10+20*5+(2**2));
 console.log(number1); //102
 // 1. -> ()
 //2. -> **
 //3. -> *,/,-
 //4. -> +,-

 //Assingment Operation
 let age= 25; //cascading effect if cal. done continues like a continues calculator calculation
//  age +=1; //26 ""//actual result 26
//  age -=2; //24 ""//actual result 23
//  age %= 10;//4 ""//actual result 5
//  age /=4//1 ""//  actual result 6.25
//  age *=1//1 "" // actual result 25
// console.log(age);

//Unary Operations

//  ++age; //26 o/p
//  age++; //26 o/p
let x=5;
 console.log(++x);//6 o/p
 console.log(x++); //5 o/p
 console.log(x); //6 o/p
