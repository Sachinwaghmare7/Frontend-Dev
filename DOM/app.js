let smallImg = document.getElementsByClassName("oldImg");
for (let i = 0; i < smallImg.length; i++) {
    smallImg[i].src = "assets/spiderman_img.png"
    console.log(`small images value ,${i} will be changed`)
}


let query = console.dir(document.querySelector("p"));
let classs = console.dir(document.querySelectorAll('.oldImg'));

let id = console.dir(document.querySelector('#description'));


let query2 = console.dir(document.querySelector("div a"));

// let change = document.querySelector("p").innerText = "how are you "


let links = document.querySelectorAll('.box a');

// for (let i = 0; i <= links.length; i++) {
//     links[i].style.color = 'yellow',
//         links[i].style.backgroundColor = 'green'
// }

for (link of links) {
    link.style.color = 'purple'
}

// let ha = document.querySelector('h1')
// ha.style.color = 'green' 


