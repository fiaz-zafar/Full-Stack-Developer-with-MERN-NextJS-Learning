//manipulation attributes
//get and set HTML attributes

//d7

function greetUser(name) {
  console.log(`Hello, ${name} !`);
}

greetUser("Alice");
greetUser("Fatima");

function calcavg(a, b, c) {
  let avg = (a + b + c) / 3;
  console.log(avg);
}

calcavg(10, 20, 30);
calcavg(1, 2, 3);

function outer() {
  let x = 10;

  function inner() {
    console.log(x);
  }

  inner();
}

outer();

const divide = (a, b) => {
  return a / b;
};

const car = {
  brand: "Tesla",
  start: function () {
    console.log("Engine on");
  },
  stop: function () {
    console.log("Engine Off");
  },
};

car.start();
car.stop();

const math = {
  add(a, b) {
    return a + b;
  },
  sub(a, b) {
    return a - b;
  },
  multiply(a, b) {
    return a * b;
  },
};

console.log(math.add(2, 3));
console.log(math.sub(4, 2));
console.log(math.multiply(5, 5));

let podium = ["Gold", "silver", "bronze"];
let [winner, runnerup, third] = podium;

console.log(winner);
console.log(runnerup);
console.log(third);

const student = {
  username: "sexyboifiaz",
  age: 69,
};

const { username: user, age: age } = student;

console.log(user);
// console.log(username)
console.log(age);

// const {age: user, age} = student;

// let [a=5,b=10]=[1];
// a=1,b=10

function greet(name = "user") {
  console.log(`Hello , My name is ${name}`);
}

greet();
greet("Fiaz");

let [a = 5, b = 10] = [20, 40];

console.log(a);
console.log(b);

const students = {
  name: "Faiz",
  eng: 99,
  math: 98,
  phy: 97,
  getavg() {
    let avg = (this.eng + this.math + this.phy) / 3;
    console.log(`${this.name} got avg Marks = ${avg}`);
  },
};

students.getavg();

const sum = (a, b) => {
  return a + b;
};

console.log(sum(4,5));

const sum1 = (a,b) => {
    console.log(a+b);
};

sum1(3,4);




const user5 = {
    name: "HornyFaiz",
    greetLater : function() {
        setTimeout (() => {
            console.log(`Hello from ${this.name}`);
        },2000);
    }
};

user5.greetLater();
