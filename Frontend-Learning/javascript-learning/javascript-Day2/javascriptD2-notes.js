// //Identifier Rules
// //An identifier is a unique name assigned to variables, functions, or objects in JavaScript. Understanding therules for valid identifiers is crucial for writing error-free code.
// //Think of identifiers as labels or names you give to different parts of your code. Just like how you have a name, every variable, function, or object in your code needs a unique identifier.

// //The Five essential rules for valid identifiers in JavaScript are:

// //1. An identifier must start with a letter (a-z or A-Z), an underscore (_), or a dollar sign ($). It cannot start with a number.

// let 123name; //  Cannot start with digit (invalid identifier)
// let 9lives; //  Cannot start with digit (invalid identifier)
// let _private; //  Starts with underscore (valid identifier)
// let $price; //  Starts with dollar sign (valid identifier)

// //2. After the first character, an identifier can contain letters, digits (0-9), underscores (_), or dollar signs ($).

// //3. Identifiers are case-sensitive, meaning that uppercase and lowercase letters are treated as different characters. For example, myVariable and myvariable are considered distinct identifiers.

// let userAge = 25;
// let userage = 30;
// let UserAge = 35;
// let USERAGE = 40;
// // These are FOUR DIFFERENT variables!
// console.log(userAge); // 25
// console.log(userage); // 30
// console.log(UserAge); // 35
// console.log(USERAGE); // 40
// //Be consistent with your casing to avoid confusion. If you name a variable userName , don't refer to it later as username or UserName .

// //4. Reserved words (keywords) in JavaScript cannot be used as identifiers. These reserved words have special meanings in the language and are used for specific purposes.
// //Common reserved words include:
// // let , const , var (variable declarations)
// // if , else , while , for (control structures)
// // function , return (function-related)
// // true , false , null , undefined (special values)
// // class , extends , import , export (advanced features)

// // Invalid - using reserved words
// let let = 10; //  Error
// let if = 20; //  Error
// let function = 30; // Error

// let letVariable = 10; // Valid identifier (not a reserved word)
// let ifCondition = 20; // Valid identifier (not a reserved word)
// let functionName = 30; // Valid identifier (not a reserved word)

// //5. Identifiers should not contain spaces or special characters (except for underscores and dollar signs). They should be descriptive and meaningful to enhance code readability.

// let user name = "John"; // Invalid identifier (contains a space)
// let 1age = 25; // Invalid identifier (starts with a number)
// let total-amount = 100; // Invalid identifier (contains a hyphen)
// let myVariable = "Hello"; // Valid identifier ( Uses camelCase and starts with a letter)
// let _myVariable = "Hello"; // Valid identifier (starts with an underscore)
// let SCORE = 90; // Valid identifier (all uppercase letters [PASCAL_CASE] and starts with a letter)

// //No other special characters are allowed. Characters like @ , # , % , & , - , + , etc., will cause errors.

// let userName = "John"; // Valid identifier
// let _age = 25; // Valid identifier
// let $salary = 50000; // Valid identifier
// let total_AMOUNT = 100; // Valid identifier

// console.log(userName); // Output: John
// console.log(_age); // Output: 25
// console.log($salary); // Output: 50000
// console.log(total_AMOUNT); // Output: 100

// //Common mistakes to avoid :
// //1 Hyphens vs Underscores: Hyphens (-) are not allowed in identifiers, while underscores (_) are valid. Use underscores for multi-word identifiers instead of hyphens.

// let user-name = "John"; // Invalid identifier (contains a hyphen)
// let user_name = "John"; // Valid identifier (uses underscore)

// //2. Starting with Numbers: Identifiers cannot start with a number. Always begin with a letter, underscore, or dollar sign.

// let 1stPlace = "Alice"; // Invalid identifier (starts with a number)
// let 99balloons = 99; // Invalid identifier (starts with a number)
// let place1st = "Alice"; // Valid identifier (starts with a letter)
// let firstPlace = "Alice"; // Valid identifier (starts with a letter)

// //3. Special Characters: Avoid using special characters (except for underscores and dollar signs) in identifiers. Stick to letters, digits, underscores, and dollar signs.

// let user@name = "John"; // Invalid identifier (contains a special character)
// let user#age = 25; // Invalid identifier (contains a special character)
// let user$name = "John"; // Valid identifier (uses dollar sign) //output: John
// let user_name = "John"; // Valid identifier (uses underscore)
// // Remember: Only _ and $ are allowed as special characters

// //identifier rules

// // An identifier is a unique name assigned to variables, functions, or objects in JavaScript. Understanding the rules for valid identifiers is crucial for writing error-free code.Think of identifiers as labels or names you give to different parts of your code. Just like how you have a name, every variable, function, or object in your code needs a unique identifier.

// //five essential rules

// //1. characters allowed
// //letters , digits, underscores , dollar sign
// //valid examples //NO SPACES
// let userName123;
// let _privateVariable;
// let $specialValue
// let total_AMOUNT;
// // Valid
// let age; // ✓ Starts with letter
// let _private; // ✓ Starts with underscore
// let $price; // ✓ Starts with dollar sign

// // No Spaces

// // Invalid
// // let 123name; // ❌ Cannot start with digit
// // let 9lives; // ❌ Cannot start with digit
// // let user name; // ❌ Error
// // let total cost; // ❌ Error
// // Valid alternatives
// let userName1; // ✓ Use camelCase
// let user_name; // ✓ Use underscores
// let totalCost; // ✓ Use camelCase

// //CASE Sensitivity
// //JavaScript is case-sensitive, meaning it treats uppercase and lowercase letters as completely different.

// let userAge = 25;
// let userage =30;
// let UserAge = 35;
// let USERAGE = 40;
// // These are FOUR DIFFERENT variables!
// console.log(userAge); // 25
// console.log(userage); // 30
// console.log(UserAge); // 35
// console.log(USERAGE); // 40

// // Reserved Words

// // You cannot use JavaScript keywords or reserved words as identifiers. These words have special meanings in JavaScript.

// // Common reserved words include:
// // let , const , var (variable declarations)
// // if , else , while , for (control structures)
// // function , return (function-related)
// // true , false , null , undefined (special values)
// // class , extends , import , export (advanced features)

// // Invalid - using reserved words
// // let let = 10; // ❌ Error
// // let if = 20; // ❌ Error
// // let function = 30; // ❌ Error
// // Valid alternatives
// let letVariable = 10; // ✓
// let ifCondition = 20; // ✓
// let functionName = 30; // ✓

// //Hyphens vs Underscores

// // // Invalid
// // let user--name = "Alice"; // ❌ JavaScript thinks: user minus name
// // // Valid
// // let user_name = "Alice"; // ✓ Underscore is allowed
// // let userName = "Alice"; // ✓ CamelCase (preferred)

// // //Starting with Numbers

// // // Invalid
// // let 1stPlace = "Gold"; // ❌ Cannot start with digit
// // let 99balloons = 99; // ❌ Cannot start with digit
// // Valid
// let firstPlace = "Gold"; // ✓ Spell out the number
// let place1st = "Gold"; // ✓ Number at end is fine
// let balloons99 = 99; // ✓ Number at end is fine

// //Special Characters

// // Invalid
// // let my#variable = 10; // ❌ # is not allowed
// // Remember: Only _ and $ are allowed as special characters
// let my_variable = 10; // ✓
// let my$variable = 10; // ✓

// //Naming Conventions
// // While JavaScript allows many valid identifier patterns, following naming conventions makes your code more readable and maintainable. These conventions are not enforced by JavaScript, but they are widely adopted by the programming community.

// // 1. camelCase (Recommended ⭐ )

// // Rule: First word lowercase, subsequent words capitalized.

// // Used for: Variables, functions, and method names

// let userName = "Alice";
let totalPrice = 99.99;
let isLoggedIn = true;
let calculateTotalCost = function() { };
let getUserInfo = function() { };

//It's the JavaScript standard
// Easy to read: getUserEmailAddress vs getuseremailaddress
// Consistent with most JavaScript libraries and frameworks

//variable
const firstNam3= "jip";
const lastName = "kin";
const dateOfBirth = " 1000-11-22";
const emailAddress = "jip@fmail.com";
//functions
function calAge(birthYear){
    return 2025 - birthYear;
}
function sendEmailNotification(email,message){
}

//snake_case

let user_name1 = "Alice";
let total_price = 99.99;
let is_logged_in = true;
let calculate_total = function() { };

//pascal case 

// Classes and Constructors
class UserAccount {
constructor(name) {
this.name = name;
}
}
class ShoppingCart {
// class code
}
// React Components
// function UserProfile() {
// return <div>Profile</div>;}

// SCREAMING_SNAKE_CASE

const MAX_LOGIN_ATTEMPTS = 3;
const API_KEY = "abc123xyz";
const PI = 3.14159;
const DATABASE_URL = "mongodb://localhost:27017";

//Hungarian Notation (Rarely Used)

let strName = "Alice"; // str = string
let numAge = 25; // num = number
let bIsActive = true; // b = boolean

// Best Practices Summary

// Use Case          Convention         Example

// Variables, camelCase userName , totalPrice
// Functions, camelCase calculateTotal , getUserData
// Constants, SCREAMING_SNAKE_CASE MAX_SIZE , API_URL
// Classes, PascalCase UserAccount , ShoppingCart
// Private variables, _camelCase _privateVar (convention, not enforced)

// Descriptive Names
// Beyond conventions, use descriptive names:

// Bad - unclear names
let x = 25;
let y = "John";
let z = true;
// Good - descriptive names
let userAge2 = 25;
let firstNam1e = "John";
let isEmailVerified = true;
// Bad - too short
let fn = "Alice";
let ln = "Smith";
// Good - clear and readable
let firstName = "Alice";
let lastNa1me = "Smith";
// Bad - abbreviations
let usrAddr = "123 Main St";
let empSal = 50000;
// Good - spelled out
let userAddress = "123 Main St";
let employeeSalary = 50000;

//Booleans and Dynamic Typing

// Booleans

// A Boolean is a data type that represents one of two values: true or false . Booleans are fundamental to
// programming logic and decision-making.

let isLoggedIn1 = true;
let isOver18 = false;
let hasPermission = true;
let isEmailVerified1 = false;

//Boolean in Condition
//Booleans are typically used in conditional statements:

let isStudent = true;
if(isStudent){
    console.log("Student discount applied");
} else {
    console.log("regular price");
}
//o/p : Student discount applied

//Boolean Expressions
// You can create boolean values through comparisons:

let age2 = 20;
let isAdult = age2 >= 18;
console.log(isAdult); //true

let score = 50;
let isPassing = score >=50;
console.log(isPassing);//true

let temp= 20;
let isHot= temp > 25;
let isCold = temp < 25;
console.log(isCold, isHot)//true, false

// Common Boolean Use Cases

// Toggle states
let isMenuOpen = false;
let isDarkMode = true;
let isPlaying = false;
// User states
let isLoggedIn4 = true;
let isAdmin = false;
let isVerified = true;
// Feature flags
let isFeatureEnabled = true;
let isBetaUser = false;
// Validation
let isEmailValid = true;
let isPasswordStrong = false;
let isFormComplete = true;

// Truthy and Falsy Values (Advanced)

// In JavaScript, values can be "truthy" or "falsy" even if they're not actual booleans:

// Falsy values (evaluate to false ):

// false
// 0
// "" (empty string)
// null
// undefined
// NaN

// Everything else is truthy, including:

// true
// 1 (or any non--zero number)
// "hello" (any non--empty string)
// [] (arrays)
// {} (objects)

//example

if(0){
    console.log("this wont run") //0 is falsy
}
if (1) {
console.log("This will run"); // 1 is truthy
}
if ("hello") {
console.log("This will run"); // non-empty string is truthy
}

// Dynamic Typing: JavaScript vs TypeScript

// Understanding the difference between dynamically typed and statically typed languages is important.

// JavaScript: Dynamically Typed

// In JavaScript, a variable's type can change during execution. You can assign different types of values to the same variable.

let xy = 5; // x is a number
console.log(typeof x); // "number"
x = "hello"; // Now x is a string - ALLOWED!
console.log(typeof x); // "string"
x = true; // Now x is a boolean - ALLOWED!
console.log(typeof x); // "boolean"
x = [1, 2, 3]; // Now x is an array - ALLOWED!
console.log(typeof x); // "object"

//TypeScript: Statically Typed

// TypeScript is a superset of JavaScript developed by Microsoft. It adds static typing, meaning you declare variable types and they cannot change.

// let xx: number = 5; // x must be a number
// console.log(x); // 5
// x = "hello"; // ❌ ERROR: Type 'string' is not assignable to type 'number'
// x = true; // ❌ ERROR: Type 'boolean' is not assignable to type 'number'
// // This will only accept numbers
// x = 10; // ✓ This works

// Strings in JavaScript

// A string is a sequence of characters used to represent text. Strings are one of the most commonly used data types in programming.

// String Declaration

// JavaScript provides three ways to create strings:

//Single quotes
let firsttName= 'alvc';

//Double quotes
let llastName="lif"

//Backtiks / Template literals
let childName= `hello "${llastName}"!`;
console.log(childName);//hello "lif"!

// Nesting Quotes

// When you need to include a quote character inside your string, you have several options:

// Use double quotes on outside, single quotes inside
let message1 = "It's a beautiful day"; // ✓ Works!
let message2 = "He said, 'Hello there!'"; // ✓ Works!
// Use single quotes on outside, double quotes inside
let message3 = 'She said, "Good morning!"'; // ✓ Works!
let message4 = 'The word "hello" is friendly'; // ✓ Works!

// Escape single quote inside single quotes
let messag2e1 = 'It\'s a beautiful day'; // ✓ Works!
// Escape double quote inside double quotes
let messag2e2 = "He said, \"Hello there!\""; // ✓ Works!

// No escaping needed!
let mes2sage1 = `It's a beautiful day`; // ✓ Works!
let mes2sage2 = `She said, "Good morning!"`; // ✓ Works!
let m2essage3 = `Use 'any' "quotes" you want!`; // ✓ Works!

//String Properties and Methods
// Length Property

let name = "Alice";
console.log(name.length); // 5
let message = "Hello, World!";
console.log(message.length); // 13
let empty = "";
console.log(empty.length); // 0

//Common string methods

//convert to upper case
let text= "hello";
console.log(text.toUpperCase());//HELLO //VERYIMP=()

//convert to lower case
let ttext= "HELLOW"
console.log(ttext.toLowerCase());

//extract part of string
console.log(text.slice(0,4));//hell -- 0123(4) -> if (5) => hello

//replace text
console.log(ttext.replace("HELLOW","jsPracticeExamples"));//jsPracticeExamples = ttext

// Escape Sequences

//Special characters that start with a backslash ( \ ):
let Newline= "firstline\nsecoundline";
console.log(Newline);//j.js:377 =>firstline
                                //secoundline
const Data=" lik \n nik"
console.log(Data);
let tab=""
