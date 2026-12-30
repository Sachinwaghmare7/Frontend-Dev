let arry = [4, 6, 7, 8, 2, 4, 7];


// let print = function (el) {
//     console.log(el);
// };

// arry.forEach(print)


// arry.forEach((el) => {
//     console.log(el);
// })

let arr = [{
    name: "sachin",
    marks: 90,

},
{
    name: "akshay",
    marks: 95,
},
{
    name: "gitanajli",
    marks: 100,
},
]


let gpa = arr.map((student) => {
    console.log(`${student.name} has score ${student.marks / 10}`)
})

// arr.forEach((student) => {
//     console.log(student.name)
// })


let num = [1, 2, 3, 4, 5, 6, 7, 4, 7, 8, 6]

// let double = num.map((el) => {
//     // return el * 2;
//     // return el * el;
// })

// let odd = num.filter((nums) => {
//     return (!(nums % 2 == 0));
// })

// let a = [2, 5, 6]

// let t = a.every((el) => {
//     return el % 2 == 0;
// })



// -------------------- find the maximum value in an array ---------------------//


let val = [70, 80, 30, 90, 60]

// let max = -1;

// for (let i = 0; i < val.length; i++) {
//     if (max < val[i]) {
//         max = val[i]

//     }
// }
// console.log(max)


// -------------------- find the maximum value in an array using reduce method---------------------//

// let max = val.reduce((max, el) => {
//     if (max < el) {
//         return el;
//     } else {
//         return max;
//     }
// })
// console.log(max)



//--------------- check if all numbers in our array multiple of 10 or not ---------------------//

let arr1 = val.every((el) => {
    return el % 10 == 0;

})


// ---------------------- find the minimum value in an array using reduce method ---------------------//

let min = val.reduce((min, el) => {
    if (min > el) {
        return el;

    } else {
        return min;
    }
})



function sum(a, b = 3) {
    return a + b
}
sum(2)



////------------------spread with objects ----------------------//


const object1 = {
    name: "sachin",
    age: 23,
}

newboj1 = { ...object1, city: "nanded" }



function sum(...args) {
    return args.reduce((sum, el) => (sum + el))
}

//-------------------- Distructuring --------------------//

let names = ["sachin", "akshay", "rohit", "vinay", "rahul", "priya"]

let [winner, runnerup, third, ...others] = names


console.log(`${winner} is the winner and ${runnerup} is the runnerup and ${third} is the third position and ${others} are the others`)