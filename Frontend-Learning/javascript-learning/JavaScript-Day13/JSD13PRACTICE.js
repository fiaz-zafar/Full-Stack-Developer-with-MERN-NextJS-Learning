// console.log("task 1");
// console.log("task2");
// console.log("task3");
// setTimeout(() => {
//     console.log("task 1.5")
// }, 1000);
// console.log("task 4");
// //o/p :JSD13PRACTICE.js:1 task 1
// // JSD13PRACTICE.js:2 task2
// // JSD13PRACTICE.js:3 task3
// // JSD13PRACTICE.js:7 task 4
// // JSD13PRACTICE.js:5 task 1.5

// //Callback function
// function fetchstudentdata(studentID,callback){
//     //simulate a database delay
//     setTimeout(() => {
//         console.log(`fetched student data ${studentID}`);
//         callback();//execute callback now that data is ready
//     }, 1000);
// }
// fetchstudentdata(111,()=>{
//     console.log("student data displayed")
// });

// // Imagine: Register (backend) → Send Email (otp/verify backend) → Update Database → Welcome SMS
// function registerUser(verificationCallback){
//     let delay = Math.floor(Math.random()*4);
//     setTimeout(() => {
//         console.log("user form sent to backend")
//         verificationCallback();
//     },delay * 1000);
// }
// function sendVerificationEmail(updateDBCallback){
//     let delay = Math.floor(Math.random()*4);
//     setTimeout(() => {
//         console.log("verify button pressed by user")
// updateDBCallback();
//     },delay * 1000);
// }
// function updateDB(welcomeSMSCallback){
//     let delay = Math.floor(Math.random()*4);
//     setTimeout(() => {
//           console.log("Data saved to DB...")
//     welcomeSMSCallback();
//     },delay * 1000);
    
// }
// registerUser(()=>{
//     sendVerificationEmail(()=>{
// updateDB(()=>{
//     console.log("done")
// })
//     })
// })



//Async Keyword
// async function Greet(){
//     return "welcome";
//     //return Promise {"welcome"}
// }
// // Greet().then((message)=>{
// //     console.log("Promise Resolved:", message)
// // });
// //Await Keyboard
// function getData(){
//     return new Promise((resolve)=>{
//         setTimeout(() => {
//             resolve("Student Name= kk")
//         }, 1000);
//     })
// }
// async function dashboard() {
//     console.log("fetch data");
//     //execution pauses here for 2sec
//     let data = await getData();
//     console.log("got data",data)
// }


let score = 95;

let result = score >= 60 ? "Pass" : "Fail";

console.log(result); 



let temp = 15;

let weather = temp > 30 ? "Hot" : temp > 20 ? "Warm" : "Cold";

console.log(weather);



let age = 10;

let status = age >= 18 ? "Adult" : "Minor";

console.log(status);




function outer () {

    let a = 20;
    let b = 30;

    function inner () {
        
        console.log(a);
        console.log(b);
    }

    inner()
}

outer();