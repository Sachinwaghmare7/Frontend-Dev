let btns = document.querySelectorAll("button")

for (btn of btns) {
    // btn.onclick = sayHello;
    // btn.onmouseenter = function () {
    //     console.log("you entered the button")
    // };
    // console.dir(btn)


    //-----------------addEventListener -------------//


    // btn.addEventListener("click", sayHello)
    // btn.addEventListener("click", sayName)
    btn.addEventListener("scroll", function () {
        console.log("you are double clicked on me")
    })
    let p = document.querySelector("p");
    p.addEventListener("click", function () {
        console.log("Paragraph has clicked");


    })
    let box = document.querySelector("div");
    box.addEventListener("mouseenter", function () {
        console.log("mouse inside the box");
    })

    let p1 = document.querySelector(".p1");
    p1.addEventListener("scroll", function () {
        console.log("scrolled");
    })



    let d1 = document.querySelector(".d1");
    let ul = document.querySelector("ul");
    let lis = document.querySelectorAll("li");
    d1.addEventListener("click", function () {
        console.log("div has clicked")
    })

    ul.addEventListener("click", function () {
        console.log("ul has clicked")
    })
    for (li of lis)
        li.addEventListener("click", function () {
            console.log("li has clicked")
        })




}
// btn.onclick = function () {
//     alert("button was clicked");
// }


function sayHello() {
    alert("this is the alert message");
}
function sayName() {
    alert("sachin");
}

// btn.onclick = sayHello;