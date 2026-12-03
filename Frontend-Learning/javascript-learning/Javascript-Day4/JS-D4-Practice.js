//strings methods and arrays
//trim()
let userName= "       cooding    ";
let cleanName = userName.trim();
console.log(cleanName);
console.log(userName);

//Case conversion method
const msg = "JavaScript";
console.log(msg.toUpperCase());
console.log(msg.toLowerCase());

//string methods with arguments
const str = "hello World";
console.log(str.indexOf("W"));
console.log(str.indexOf("o"));//4

//method chaining
let comment = "     world  ";
let result = comment.trim().toUpperCase();
console.log(result);//WORLD
console.log(comment);//     world

//slicing strings
let word = "Mountains";
console.log(word.slice(0,5));
console.log(word.slice(1,6));
console.log(word.slice(3));

//replaceing substrings
let fruit = "i lov apple pui and apple juice";
console.log(fruit.replace("apple","cherry"));
console.log(fruit.replace("lov","love"));

//arrays
let colors =["red","blue","purple"];
console.log(colors[1]);//blue

const fruits1=["mango","apple","berry"];
console.log(fruits1[2]);//berry
fruits1[0]="banana";
console.log(fruits1[0]);//banana
console.log(fruits1);//(3) ['banana', 'apple', 'berry']
// 0
// : 
// "banana"
// 1
// : 
// "apple"
// 2
// : 
// "berry"
// length
// : 
// 3
// [[Prototype]]
// : 
// Array(0)

//splice method
let months =["jan","march","april"];
// months.splice(1,0,"feb");
// console.log(months);
months.splice(0,2,"june");//june,april
console.log(months);//starts from jan , deletes 2 jan and march and replace both with june

//array reference
console.log([1]==[1]);//false
let arr1 =[1,2,3];
let arr2 = arr1 //copy reference
arr2[0]=99;//both arr1 and arr2 are now [99,2,3]
arr1[1]=10;//both arr1 and arr2 are now [99,10,3]
console.log(arr1)
console.log(arr2)

//Nested array
let grid =[[1,2],[3,4]];
console.log(grid[0][1]);//2
console.log(grid[1][0]);//3
console.log(grid[1][1]);//4








