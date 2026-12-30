// function hello() {
//     let dice = Math.floor(Math.random() * 6) + 1
//     console.log(dice)


// }
// hello();


// function printInfo(name, age) {
//     console.log(`${name}age is ${age}`);

// }
// printInfo("Sachin:", 23);


// function avg(a, b, c) {
//     console.log((a + b + c) / 3)

// }
// avg(10, 3, 3)


// function table(n) {
//     for (let i = 1; i <= 10; i++) {
//         table = n * i;
//         console.log(table)
//     }
// }
// table(4);


// function isAdult(age) {
//     if (age >= 18) {
//         return "Adult";

//     } else {
//         return "Not Adult";
//     }
// }
// isAdult(23);


// function sumNo(n) {
//     let sum = 0;
//     for (let i = 1; i <= n; i++) {
//         sum = (sum + i);

//     }
//     return sum;
// }
// sumNo(3);



// let str = ["sachin", "ajay", "rahul", "rohit", "!"]

// function concat(str) {
//     let result = ""

//     for (let i = 0; i < str.length; i++) {
//         result = result + str[i];
//     }
//     return result;
// }



// lexical function scope

// function add() {
//     let a = 20;
//     let b = 30;
//     console.log(a)

//     function mul() {

//         console.log(b);
//     }
//     mul()
// }


// let greet = "hello"


// function changeGreet() {
//     let greet = "namsate"
//     console.log(greet)
//     function innerGreet() {

//         console.log(greet)
//     }
//     innerGreet();
// }



// console.log(greet);
// changeGreet();





// //Fuction Experssion



// let sum = function (a, b) {
//     return a + b;

// }
// console.log(sum(3, 5))






// //higher order function


// function multipleGreet(func, count) {
//     for (let i = 1; i <= count; i++) {
//         func();
//     }


// }
// let Greet = function () {
//     console.log("hello");


// }
// multipleGreet(Greet, 100)


// // higher end


// function addEvenFactory(request) {
//     if (request == "odd") {
//         return function (n) {
//             console.log(!(n % 2 == 0));

//         }

//     } else if (request == "even") {
//         return function (n) {
//             console.log(n % 2 == 0)
//         }
//     } else {
//         console.log("wrong request")
//     }
// }



// const calculator = {
//     add: function (a, b) {
//         return a + b
//     },
//     sub: function (a, b) {
//         return a - b;
//     },
//     mul: function (a, b) {
//         return a * b;
//     }
// };

