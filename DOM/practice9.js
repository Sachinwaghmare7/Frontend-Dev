

let btn = document.createElement("button");
let input = document.createElement("input");
btn.innerText = "click me"

document.querySelector('h1').append(btn);
document.querySelector('h1').append(input);

btn.setAttribute('id', "btn");
input.setAttribute('placeholder', "username");

let button = document.querySelector("#btn");
button.classList.add("btnstyle");

let h1 = document.createElement("h1");
h1.innerHTML = "<u>DOM Practice</u>";

document.querySelector("body").append(h1);

let p = document.createElement("p");
p.innerHTML = "now my  <b> practice </b> time started ";

document.querySelector("body").append(p);




