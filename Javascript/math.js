// let num = Math.random() * 10;
// console.log(num)

// let val = Math.floor(num = Math.random() * 100);

// console.log(val + 1)


let max = prompt("please Enter your Max no:")

let random = Math.floor(Math.random() * max) + 1;

console.log(random)

let guess = prompt("Guess the random no:")



while (true) {
    if (guess == "quit") {
        console.log("you are Quite")
        break;
    } else if (guess == random) {
        console.log("you are right congrats!:");
        break;
    } else if (guess < random) {
        guess = prompt("your no is small please try again:")

    } else {
        guess = prompt("your no is largest please try again")
    }
}