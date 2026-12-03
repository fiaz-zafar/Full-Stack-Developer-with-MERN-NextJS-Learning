//Creating Object Literals
const location1 ={
    lattidude : "28.0",
    longitude: "77.8"
};
console.log(location1);

const studentProfile = {
    fullName: "alex",
    age: 11,
    gpa : 2.2,
    city:"hyd"
}
console.log(studentProfile)

//Challenge: Social Media Post
const post={
 username : "kid",
 content:"learning",
 likes:123,
 repost:22,
 tags:["java","coding"]
};
console.log(post);

//Accessing Object Value
const student = {
    name:"gg",
    age:11,
    city:"hyd",
    country: "india"
};
//dot notations
console.log(student.name);//gg
//braket notation
console.log(student["age"]);//11
console.log(student.city);//hyd
console.log(student["country"]);//india

//modify objects
//update
let students = {
name:"kid",
age :11,
city:"uj"
};
//updating existing property
students.city = "cucu";
console.log(students);//name: 'kid', age: 11, city: 'cucu'}
students.age = 23;
//adding new properties
students.gender = "male";
students.grade = "A+";
console.log(students);
// {name: 'kid', age: 23, city: 'cucu', gender: 'male', grade: 'A+'}
// age :  23
// city : "cucu"
// gender :  "male"
// grade :  "A+"
// name : "kid"
// [[Prototype]] : Object

//Deleting objects
let social={
    userName1:"kkke",
    post:1,
    comment:22
}
//deleting property
delete social.comment;
console.log(social);//{userName1: 'kkke', post: 1}
console.log(social["comment"]);//undefined

//object of objects(nested)
