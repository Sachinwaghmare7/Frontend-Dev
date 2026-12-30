//--------------------- this keyword when we use ---------------------//

// const student = {
//     name: "sachin",
//     age: 23,
//     roll: 1,
//     eng: 50,
//     math: 70,
//     sci: 80,
//     getAvg() {
//         let avg = (this.eng + this.math + this.sci) / 3;
//         console.log(`${this.name}  got avg marks of :${avg}`);

//     }
// }

//======================       ====================//


// ---------------------- try catch --------------------//



// console.log("hello")
// console.log("hello")
// console.log("hello")
// console.log("hello")
// try {
//     console.log(a)
// } catch (e) {
//     console.log("veriable a is not defined error cougth     ")
//     console.log(e)
// }
// console.log("hello")
// console.log("hello")



// ------------------------ arrow functions -------------------//


// const sum = (a, b) => {
//     console.log(a + b)

// }

// const cube = (n) => {

//     return n * n * n;

// }


// const suma = (a, b) => (
//     a + b
// )





//-----------------Set timeout Function ----------------//

// console.log("hi there!")

// setTimeout(() => {
//     console.log("Alone World");

// }, 4000)

// console.log("Welcome to");


// let id = setInterval(() => {
//     console.log("Alone World");

// }, 2000)

// clearInterval(id)


// let id2 = setInterval(() => {
//     console.log("Welcome sachin");

// }, 2000)




///---------------- this keyword how works ----------//

const studenta = {

    name: "sachin",
    age: 23,
    marks: 80,
    prop: this, //Globle scope
    getName: function () {
        console.log(this);
        return this.name;

    },
    getMarks: () => {
        console.log(this);      // parent scope => window object
        return this.marks;

    },
    getInfo1: function () {
        setTimeout(() => {
            console.log(this);  // student 
        }, 2000);
    },
    getInfo2: function () {
        setTimeout(function () {
            console.log(this);   // window
        }, 2000);
    },


};