// let btn = document.querySelector("button");
// let ul = document.querySelector("ul");
// let ipt = document.querySelector("input");


// btn.addEventListener("click", function (e) {
//     let item = document.createElement("li")

//     if (ipt.value.trim() === "") {
//         alert("enter Item name")
//     } else {

//         item.innerText = ipt.value;
//         let delBtn = document.createElement("button");
//         delBtn.innerText = "delete";
//         delBtn.classList.add("delete");

//         ul.appendChild(item);
//         item.appendChild(delBtn)

//         console.log(ipt.value)
//         ipt.value = "";
//     }


// });

// ul.addEventListener("click", function (event) {
//     if (event.target.nodeName == "BUTTON") {
//         let ListItem = event.target.parentElement;
//         ListItem.remove();
//         console.log("delete");

//     } else {
//         console.log("don't Delete")
//     }

// })



let ipt = document.querySelectorAll("input");
let btns = document.querySelectorAll("button");
let res = document.querySelector("div");

for (let btn of btns) {

    btn.addEventListener("click", function (event) {
        if (ipt[0].value.trim() === "" || ipt[1].value.trim() === "") {
            alert("enter No")
        } else {
            let num1 = Number(ipt[0].value);
            let num2 = Number(ipt[1].value);

            let op = event.target.innerText.trim();
            if (op === "+") {
                res.innerHTML = num1 + num2;

            } else if (op === "-") {
                res.innerHTML = num1 - num2;
            } else if (op === "*") {
                res.innerHTML = num1 * num2;
            }
        }

    });
}

















// let delBtns = document.querySelectorAll(".delete");
// for (delBtn of delBtns) {
//     delBtn.addEventListener("click", function () {
//         let per = this.parentElement;
//         per.remove();


//     })
// }