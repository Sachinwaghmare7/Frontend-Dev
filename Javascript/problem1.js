// problem show the largest no in array using function

// let arry = [12, 23, 43, 21, 45, 35, 65, 33, 45,]
// let num
// function getElement(arry, num) {
//     for (let i = 0; i < arry.length; i++) {
//         if (arry[i] > num) {
//             console.log(`lager No :${i}`)
//         }


//     }
// }

// getElement(arry, 35)




// ----------------problem 2----------------//


let str = "aabbddjfdjhffldkfdfbsfd"

function getUniqueStr() {
    let ans = ""

    for (let i = 0; i < str.length; i++) {

        let currchar = str[i];

        if (ans.indexOf(currchar) == -1) {

            ans += currchar;

        }


    }

    return ans;



}
getUniqueStr(str);