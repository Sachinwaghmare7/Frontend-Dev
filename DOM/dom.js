let p = document.createElement('p');
p.innerText = "this is the new paragraph tag added using javascript";
let h1 = document.querySelector('h1');
p.classList.add("red");
h1.insertAdjacentElement('afterend', p);
console.dir(p);
let h3 = document.createElement('h3');
h3.innerText = "I am a h3 tag";

h3.classList.add("blue");
h1.append(h3);
console.dir(h3);

let div = document.createElement('div');
let newH1 = document.createElement('h1');
let newP = document.createElement('p');
// let img = document.createElement('img')

newH1.innerText = "this is the new h1 tag";
newP.innerText = "this is the new paragraph tag";
div.classList.add("div1");
newH1.classList.add("newH");
newP.classList.add("newP");

div.append(newH1);
div.append(newP);
// div.append(img)
// div.innerText = "this is the div";


p.append(div)
console.dir(div)