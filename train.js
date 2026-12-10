function checkContent(word1, word2) {
  // function creating

  word1 = word1.toLowerCase(); // Katta va kichik harflarni bir xil holatda kichik holatga o'zgartiramiz
  word2 = word2.toLowerCase();

  if (word1.length !== word2.length) {
    return false; // stringlar faqat uzunligini solishtiramiz!!
  }

  for (let i = 0; i < word1.length; i++) {
                                                    // for loop
    let index = word2.indexOf(word1[i]);        // bu qator orqali esa word2 ichidan word1 dagi harfni qidiradi

    if (index === -1) {
      return false;                          
    }                                 //yuqoridagi index qatorinig davomi ya'ni harf topilmasa return false qaytarsin

    word2 = word2.slice(0, index) + word2.slice(index + 1);
  }                      // bu esa topilgan harfni o'chiradi yani yana qayta qidirganda vaqt ketmasligi uchun. 

  return true;          // barcha shartlarga to'g'ri kelsa true qaytarsin. 
}

console.log(checkContent("mitgroup", "gmtiprou"));

// class Shop {
//     constructor(non, lagmon, cola) {
//         this.non = non;
//         this.lagmon = lagmon; this.cola = cola;
//     }

//     //  avval qoldiq ko'rish qismimiz
//     stock() {
//         const now = new Date();
//         const soat = now.getHours();
//         const daqiqa = now.getMinutes();

//         console.log(`Hozir ${soat}:${daqiqa} da ${this.non} ta non, ${this.lagmon} ta lagmon va ${this.cola} ta cola mavjud!`);
//     }

//     //  bu yerda mahsulot sotish
//  sell(mahsulot, soni) {
//         const now = new Date();
//         const soat = now.getHours();
//         const daqiqa = now.getMinutes();

//         if (mahsulot === "non") {
//             this.non = this.non - soni;
//         } else if (mahsulot === "lagmon") {
//             this.lagmon = this.lagmon - soni;
//         } else if (mahsulot === "cola") {
//             this.cola = this.cola - soni;
//         }

//         console.log(`Sotish vaqti: ${soat}:${daqiqa}`);
//     }
// receive(mahsulot, soni) {  // endi mahsulotni qabul qilamiz
//         const now = new Date();
//         const soat = now.getHours();
//         const daqiqa = now.getMinutes();

//         if (mahsulot === "non") {
//             this.non = this.non + soni;
//         } else if (mahsulot === "lagmon") {
//             this.lagmon = this.lagmon + soni;
//         } else if (mahsulot === "cola") {
//             this.cola = this.cola + soni;
//         }

//         console.log(`Qabul qilish vaqti: ${soat}:${daqiqa}`);
//     };
// };
// const shop = new Shop(4, 5, 2);

// shop.stock();
// shop.sell("non", 3);
// shop.receive("cola", 4);
// shop.stock();

// -------------------------------------
// console.log("Jack Ma maslahatlari");
// const list = [
//     "yaxshi talaba bo'ling", // 0-20
//     "togri boshliq tanlash va ko'proq xato qiling", // 20-30
//     "ozingizga ishlashingizni boshlang", //30-40
//     "siz kuchli bo'lgan narsani qiling", // 40-50
//     "yoshlarga investitsiya qiling", //40-50
//     "endi dam oling, foydasi yo'q endi", // 60
// ];

// async function maslahatBering(a, ) {
//     if (typeof a !== "number") throw Error("insert a number",null);
//     else if(a <= 20) return list[0];
//     else if(a <20 && a <= 30) return list[1];
//     else if(a <30 && a <= 40) return list[2];
//     else if(a <40 && a <= 50) return list[3];
//     else if(a <50 && a <= 60) return list[4];
//     else {
//         return new Promise((resolve, reject) => {q
//             resolve(list[5]);
// })
// return list[5];
// setTimeout(function () {
//   callback(null, list[5]);
// })

// }

// }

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
//     let javob = await maslahatBering(20);
//     console.log(javob);
//     javob = await maslahatBering(31);
//     console.log(javob);
//     javob = await maslahatBering(45);
//     console.log(javob);
//     javob = await maslahatBering(55);
//     console.log(javob);
//     javob = await maslahatBering(65);
//     console.log(javob);

// }
// run();
