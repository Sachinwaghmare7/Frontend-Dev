let arr = [2, 3, 4, 5, 6, 7, 8]

let squareAvg = arr.map((num) => num * num)
console.log(squareAvg)


let sum = squareAvg.reduce((acc, el) => acc + el, 0)
console.log(sum)

let avg = sum / arr.length
console.log(avg)



/* ---------------- Create a new array using the map function whose each element is equal to the
original element plus 5------------------------*/



let num = [1, 2, 3, 4, 5, 6, 7, 8]


let newNum = num.map((el) => {
    return console.log(el + 5)
});
console.log(newNum);


/* ----------------------------- Create a new array using the map function whose each element is equal to the
original element plus 5  ----------------*/




let string = ["hello", "world", "javascript"]

let newString = string.map(function (el) {
    return el.toUpperCase()
})
console.log(newString)



/* ------------- Write a function called doubleAndReturnArgs which accepts an array and a
variable number of arguments. The function should return a new array with the original
array values and all of the additional arguments <doubled className*/



const doubleAndReturnArgs = (arr, ...args) => [...arr, ...args.map((el) => el * 2),];
doubleAndReturnArgs([1, 2, 3], 4, 4);

