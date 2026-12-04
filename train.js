<<<<<<< HEAD
// console.log("train task ishga tushdi");
=======
console.log("Jack Ma maslahatlari");
const list = [
    "yaxshi talaba bo'ling", // 0-20
    "togri boshliq tanlash va ko'proq xato qiling", // 20-30
    "ozingizga ishlashingizni boshlang", //30-40
    "siz kuchli bo'lgan narsani qiling", // 40-50
    "yoshlarga investitsiya qiling", //40-50
    "endi dam oling, foydasi yo'q endi", // 60
];

async function maslahatBering(a, ) {
    if (typeof a !== "number") throw Error("insert a number",null);
    else if(a <= 20) return list[0];
    else if(a <20 && a <= 30) return list[1];
    else if(a <30 && a <= 40) return list[2];
    else if(a <40 && a <= 50) return list[3];
    else if(a <50 && a <= 60) return list[4];
    else {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
            resolve(list[5]);
            },5000);
        })
        // return list[5];
        // setTimeout(function () {
        //   callback(null, list[5]);
        // })
        
    }

}

// call via then/catch
// console.log("passed here 0");
// maslahatBering(65)
// .then((data) => {
//     console.log('javob:', data);
// })
// .catch((err)=> {
//     console.log("ERROR:", err);
// });
// console.log("passed here 1");
// maslahatBering(65, (err, data) => {
//     if(err) console.log("ERROR:", err);
//     else {
//         console.log("javob:", data);
//     }
// });
// console.log("passed here 1"); 

// async function run() {
//     let javob = await maslahatBering(70);
//     console.log(javob);
//     javob = await maslahatBering(31);
//     console.log(javob);
//     javob = await maslahatBering(45);
//     console.log(javob);
//     javob = await maslahatBering(55);
//     console.log(javob);
// }
// run();
>>>>>>> d27b710 (feat: train callback asyn functions)
