// function saveToDb(Data, success, failur) {
//     let internetSpeed = Math.floor(Math.random() * 10) + 1;
//     if (internetSpeed > 4) {
//         success();
//     } else {
//         failur();

//     }

// }

// saveToDb("sachin waghmare", () => {
//     console.log(" success : data will be saved!");
//     saveToDb("hello world", () => {
//         console.log("success : data2 will be saved!")
//         saveToDb("welcome in javascript :", () => {
//             console.log("success 3 : data 3 will be saved!");
//         }, () => {
//             console.log("failure 3: weak connection!");
//         })
//     }, () => {
//         console.log("failure2 : week connection!")
//     })
// }, () => {
//     console.log("failure : internet speed low!");
// });


function saveToDb(Data) {
    return new Promise((resolve, reject) => {
        let internetSpeed = Math.floor(Math.random() * 10) + 1;
        if (internetSpeed > 4) {
            resolve("Success : Data was saved");
        } else {
            reject("Failure : weak connection");
        }
    })
}
// saveToDb("sachin").then(() => {
//     console.log(" Data1 saved ");
//     saveToDb("sachin second data was saved")
//         .then(() => {
//             console.log("data2 saved");

//         })
// })

//     .catch(() => {
//         console.log("promise was rejected");
//     })


////////////// improve promices version //////////////////////
saveToDb("sachin").then((result) => {
    console.log(" Data1 saved ", result);

    return saveToDb("sachin second data was saved")

})
    .then((result) => {
        console.log("data2 saved");
        console.log(result);
        return saveToDb("sachin third");

    })
    .then((result) => {
        console.log("third data saved");
        console.log(result);
    })


    .catch((error) => {
        console.log("promise was rejected");
        console.log(error);
    })
