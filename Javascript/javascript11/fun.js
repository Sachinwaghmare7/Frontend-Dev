// function hello() {
//     console.log("inside hello function!");
//     console.log("hello");

// }

// function demo() {

//     console.log("calling hello function!");
//     hello();
//     console.log("hey!   ")

// }

// console.log("calling demo function")
// demo();


// function one() {
//     return 1;
// }
// function two() {
//     return one() + one();
// }
// function three() {
//     let ans = two() + one();
//     console.log(ans);
// }
// three();


// setTimeout(function () {
//     console.log("hello!")
// }, 2000)
// console.log("how are you!")



let h2 = document.querySelector("h2");
// setTimeout(function () {

//     h2.style.color = "red";
// }, 1000)
// setTimeout(function () {

//     h2.style.color = "black";
// }, 2000)
// setTimeout(function () {

//     h2.style.color = "green";
// }, 3000)
// h2.classList.add("color")

///////////////////// best way ///////////////////////
// function changeColor(color, delay, nextColorChange) {
//     setTimeout(function () {
//         h2.style.color = color;
//         if (nextColorChange) nextColorChange();
//     }, delay)

// }
// changeColor("red", 1000, () => {
//     changeColor("orange", 1000, () => {
//         changeColor("green", 1000, () => {
//             changeColor("yellow", 2000)
//         })
//     });
// });

function changeColor(color, delay) {
    return new Promise((resolve, reject) => {
        setTimeout(function () {
            h2.style.color = color;
            resolve("color changed");

        }, delay)

    });
}

// changeColor("red", 1000, () => {
//     changeColor("orange", 1000, () => {
//         changeColor("green", 1000, () => {
//             changeColor("yellow", 2000)
//         })
//     });
// });
