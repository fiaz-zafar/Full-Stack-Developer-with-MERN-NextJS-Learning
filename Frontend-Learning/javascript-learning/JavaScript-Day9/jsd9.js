// Introduction to Modern Array Methods

// Modern JavaScript gives us powerful built-in methods to work with arrays. Instead of writing for loops, we can use these methods to make our code cleaner and more readable.

//forEach method

//forEach executes a function once for each element in an array. It's like a modern replacement for the traditional for loop.

//syntax
// array.forEach((element, index, array) => {
// code to execute
// });

//example : print all numbers
let num = [10,34,23,55];
num.forEach((N)=>{
    console.log(N);
});//o/p:
//10
//34..

//add price symbol
let prices = [11,123,1234];
prices.forEach((price)=>{
    console.log(`$${price}`);
});//o/p: $11
//$123...

//print with index([1],[2],etc..)
const fruits1=["apple","banana","mango"];
fruits1.forEach((fruits,index)=>{
    console.log(`${index+1}.${fruits}`);
});//1.apple
// jsd9.js:32 2.banana
// jsd9.js:32 3.mango

//calculate total in forEach

let scores = [22,11,34,44]
let total = 0;
scores.forEach((score)=>{
    total += score;
})
console.log(`total:${total}`);//total:111

//examle 2

let rates=[11,22,33];
let index1 = 0;
rates.forEach((rate)=>{
    index1+=rate;
})
console.log(`Rate=${index1}`);//rate=66

//modify external array

let names = ["alice","bob","kid"];
let captializationNames=[];
names.forEach((name)=>{
    captializationNames.push(name.toUpperCase());
});
console.log(captializationNames);

//map method

// map creates a new array by transforming each element. It "maps" each input to an output.

//syntax

// let newArray = array.map((element) => {
// return transformedElement;
// });

// example
//double all numbers
let numbers= [1,2,3,4,5];
let doubled=numbers.map((num)=>num*2);
console.log(doubled , numbers);

//convert to uppercase

let id = ["kik","chip","kip"];
let upperName = id.map((card)=> card.toUpperCase());
console.log(upperName);//o/p:['KIK', 'CHIP', 'KIP']

//Extract properties from objects
let students=[
    {name:"kij",age:11},
    {name:"lik",age :22},
    {name:"juf",age:13}
];
let studentName = students.map((student)=>student.name
);
console.log(studentName);
//age
let studentAge = students.map((student)=>student.age);
console.log(studentAge);//[11,22,13]

//Add sales tax
let price = [12,34,55,68];
let pricesWithTax = price.map((price)=>price * 1.18);
console.log(pricesWithTax);//[14.16, 40.12, 64.89999999999999, 80.24]

