// async function greet() {
//     throw "404 page not found";
//     return "hello";
// }

// greet()
//     .then((result) => {
//         console.log("promise was successful");
//         console.log("result was:" + result);
//     })
//     .catch((err) => {
//         console.log("promise was rejected with the err :" + err);
//     });

// let demo = async () => {
//     return 5;
// }



// function colorChange(color, delay) {
//     return new Promise((resolve, reject) => {

//         setTimeout(() => {

//             let num = Math.floor(Math.random() * 10) + 1;
//             if (num > 3) {
//                 reject("promise was rejected..!")
//             }

//             (document.querySelector("h1")).style.color = color;
//             console.log(`color changed ${color}`);
//             resolve("color changed");
//         }, delay);
//     });
// }

// async function demo() {
//     try {

//         await colorChange("green", 1000);
//         await colorChange("orange", 1000);
//         await colorChange("red", 1000);
//         await colorChange("purple", 1000);

//     } catch (err) {
//         console.log("error caught");
//         console.log(err);
//     }
//     let a = 5;
//     console.log(a);


// }


// function getNum() {
//     return new Promise((resolve, rejected) => {

//         setTimeout(() => {
//             let num = Math.floor(Math.random() * 10) + 1;
//             console.log(num);
//             resolve();
//         }, 1000);
//     });
// }
// async function demo() {
//     await getNum();
//     await getNum();

//     await getNum();
//     getNum();
//     getNum();
// }

// let jsonRes = '{"fact":"Cats have \\"nine lives\\" thanks to a flexible spine and powerful leg and back muscles","length":83}';
// let validRes = JSON.parse(jsonRes);
// console.log(validRes.fact);


// let student = {
//     name: "sachin",
//     marks: 20,
// };

// let jsonVal = JSON.stringify(student);
// console.log(jsonVal)


///------------------fetch method ----------------//

// let url = 'https://catfact.ninja/fact';
// async function getFacts() {
//     try {
//         let res = await fetch(url);
//         let data = await res.json();
//         console.log(data.fact);
//         let res2 = await fetch(res)
//         let data2 = await res2.json();
//         console.log(data.fact);
//     } catch (err) {
//         console.log(err);
//     }
//     console.log("bye");

// }


// fetch(url)
//     .then((response) => {
//         console.log(response);
//         return response.json();
//     })
//     .then((data) => {
//         console.log("Data1 =", data.fact);
//         return fetch(url);
//     })
//     .then((response) => {
//         return response.json();
//     })
//     .then((data2) => {
//         console.log("data2 = ", data2)
//     })

//     .catch((err) => {
//         console.log("ERROR", err);

//     })


//////////------------------------- Axios method ----------////////\\

let btn = document.querySelector("button");
let url2 = "https://dog.ceo/api/breeds/image/random";

btn.addEventListener("click", async () => {
    let link = await getImage();
    let img = document.querySelector("#result");
    img.setAttribute("src", link);


});




async function getImage() {
    try {

        let res = await axios.get(url2);
        return res.data.message;

    } catch (e) {
        console.log("ERROR =", e);
        return "NOT Found ERROR";

    }
}


let url = 'https://catfact.ninja/fact';

async function getJokes() {
    try {
        const config = { headers: { Accept: "Application/json" } }
        let res = await axios.get(url, config);
        console.log(res.data);

    } catch (err) {
        console.log(err);

    }
}


let url3 = "http://universities.hipolabs.com/search?name=";
let btn1 = document.querySelector("#btn");

btn1.addEventListener("click", async () => {
    let country = document.querySelector("input").value;
    console.log(country);
    let colleges = await getColleges(country)
    show(colleges);


});

function show(colleges) {
    let list = document.querySelector("#list");
    list = "";
    for (col of colleges) {

        console.log(col.name);
        let li = document.createElement("li");
        li.innerText = col.name;
        list.appendChild(li);
    }
}


async function getColleges(country) {
    try {

        let res = await axios.get(url3 + country);
        return res.data;
    } catch (err) {
        console.log("Error :", err);
        return []
    }


}