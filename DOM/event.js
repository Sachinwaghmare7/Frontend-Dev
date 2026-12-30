// let btn = document.querySelector("button");
// btn.addEventListener("click", function () {
//     let h3 = document.querySelector("h3");
//     let getColor = getRandomColor();
//     h3.innerText = getColor;
//     let div = document.querySelector("div")
//     div.style.backgroundColor = getColor;

//     console.log("color Updated");
// })

// function getRandomColor() {
//     let red = Math.floor(Math.random() * 255);
//     let green = Math.floor(Math.random() * 255);
//     let blue = Math.floor(Math.random() * 255);

//     let color = `rgb( ${red},${green},${blue})`;
//     return color

// }
// let btn = document.querySelector("button");

// btn.addEventListener("click", function () {
//     let h3 = document.querySelector("h3");
//     let getColor = getRandomColor();
//     h3.innerText = getColor
//     let div = document.querySelector("div");
//     div.style.backgroundColor = getColor;
//     console.log("color Updated")

// })
// function getRandomColor() {
//     let red = Math.floor(Math.random() * 255);
//     let green = Math.floor(Math.random() * 255);
//     let blue = Math.floor(Math.random() * 255);

//     let color = `rgb( ${red},${green},${blue})`;
//     return color;

// }



///////-----------------this keyword how use -----------//

// let h1 = document.querySelector("h1");
// let h2 = document.querySelector("h2");
// let p = document.querySelector("p");
// let btn1 = document.querySelectorAll("button");

// function changeColor() {
//     console.dir(this.innerText);
//     this.style.backgroundColor = "red";
// }

// h1.addEventListener("click", changeColor);
// h2.addEventListener("click", changeColor);
// p.addEventListener("click", changeColor);
// btn1.addEventListener("click", changeColor);



// let btn = document.querySelector("button");
// btn.classList.add("btn")


// btn.addEventListener("click", function () {
//     console.dir(this.innerText = "hey Hello!")
//     this.style.backgroundColor = "blue";
// })


// function changeColor() {
//     console.dir(this.innerText)
//     this.innerText = "hello"
//     this.style.backgroundColor = "blue"
//     this.style.color = "white"


// }

// let h1 = document.querySelector("h1");
// let p = document.querySelector("p");
// h1.addEventListener("click", changeColor)
// p.addEventListener("click", changeColor)


// let int = document.querySelector("input");
// int.addEventListener("keydown", function (event) {
//     // console.log("key:", event.key)
//     // console.log("code:", event.code)
//     // console.log(event)
//     // console.dir("key was pressed")
//     console.log("code =", event.code);
//     if (event.code == "ArrowUp") {
//         console.log("character moved forward");
//     } else if (event.code == "ArrowDown") {
//         console.log("character moving backward");

//     } else if (event.code == "ArrowRight") {
//         console.log("character moved right");

//     } else if (event.code == "ArrowLeft") {
//         console.log("character moved left");

//     }
//     console.log("code =", event.code);
//     if (event.code == "\KeyW") {
//         console.log("character moved forward");
//     } else if (event.code == "KeyR") {
//         console.log("character moving backward");

//     } else if (event.code == "KeyL") {
//         console.log("character moved right");

//     } else if (event.code == "KeyA") {
//         console.log("character moved left");
//     }
// })


///-------------form data Extracting ------------------//


let form = document.querySelector("form");
form.addEventListener("submit", function (event) {
    console.dir(form)
    event.preventDefault();

    //     let btn = document.querySelector("button")
    //     console.dir(btn);
    //     console.log(btn.innerText)
    //     // console.log(ipt.value)
    //     // let us = form.elements[0]
    //     // let pa = form.elements[1]
    //     let us = this.elements[0];
    //     let pa = this.elements[1];
    //     console.log(us.value)
    //     console.log(pa.value)



    //     let selectedGender = document.querySelector('input[type="radio"][name="gender"]:checked');

    //     // 2. Check if the user actually selected an option before accessing .value
    //     if (selectedGender) {
    //         console.log(selectedGender.value);

    //     } else {
    //         alert("Please select a gender.");
    //     }

    //     alert(`Hi ${us.value}, Your password set to be ${pa.value}`)


    //     // alert("form submited")
})

let user = document.querySelector("#user")
user.addEventListener("change", function () {
    console.log("value will be changed")
    console.log("final value ", user.value)



})
user.addEventListener("input", function () {
    console.log("value will be changed")
    console.log("final value ", user.value)
})  