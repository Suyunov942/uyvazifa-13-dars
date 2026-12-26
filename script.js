
// 1-BO'LIM

// //1
// let soat = Number(prompt("Soatni kiriting:"))
// let minut = soat * 60
// console.log(minut)


// //2
// let ism = prompt("Ismingizni kiriting:")
// let yosh = Number(prompt("Yoshingizni kiriting:"))
// console.log(ism, yosh)


// //3
// let matn = "Salom"
// let son = 25
// let rost = true
// console.log(typeof matn)
// console.log(typeof son)
// console.log(typeof rost)


// //4
// let son1 = Number(prompt("1-son:"))
// let son2 = Number(prompt("2-son:"))
// let yigindi = son1 + son2
// console.log(yigindi)


// //5
// let son1 = Number(prompt("1-son:"))
// let son2 = Number(prompt("2-son:"))
// let son3 = Number(prompt("3-son:"))
// let orta = (son1 + son2 + son3) / 3
// console.log(orta)


// //6
// let son1 = Number(prompt("1-son:"))
// let son2 = Number(prompt("2-son:"))
// let kopaytma = son1 * son2
// console.log(kopaytma)


// //7
// let son1 = Number(prompt("1-son:"))
// let son2 = Number(prompt("2-son:"))
// let bolinma = son1 / son2
// console.log(bolinma)


// //8
// let son1 = Number(prompt("1-son:"))
// let son2 = Number(prompt("2-son:"))
// let yigindi = son1 * son1 + son2 * son2
// console.log(yigindi)


// //9
// let son1 = Number(prompt("1-son:"))
// let son2 = Number(prompt("2-son:"))
// let ayirma = son1 * son1 * son1 - son2 * son2 * son2
// console.log(ayirma)


// //10
// let son1 = Number(prompt("1-son:"))
// let son2 = Number(prompt("2-son:"))
// let kub1 = son1 * son1 * son1
// let kub2 = son2 * son2 * son2
// console.log(kub1 * kub2)


// 2-BO'LIM

// //1
// let son = Number(prompt("Son kiriting:"))
// if (son > 0) {
//     console.log("Musbat")
// } else if (son < 0) {
//     console.log("Manfiy")
// } else {
//     console.log("Nol")
// }


// //2
// let son1 = Number(prompt("1-son:"))
// let son2 = Number(prompt("2-son:"))
// if (son1 > son2) {
//     console.log(son1)
// } else if (son2 > son1) {
//     console.log(son2)
// } else {
//     console.log("Teng")
// }


// //3
// let son = Number(prompt("Son kiriting:"))
// if (son == 0) {
//     console.log("Nol")
// } else {
//     console.log("Nol emas")
// }


// //4
// let son1 = Number(prompt("1-son:"))
// let son2 = Number(prompt("2-son:"))
// if (son1 == son2) {
//     console.log("Teng")
// } else {
//     console.log("Teng emas")
// }


// //5
// let son = Number(prompt("Son kiriting:"))
// if (son % 3 == 0 && son % 5 == 0) {
//     console.log("FIZZBUZZ")
// } else if (son % 3 == 0) {
//     console.log("FIZZ")
// } else if (son % 5 == 0) {
//     console.log("BUZZ")
// } else {
//     console.log(son)
// }


// //6
// let yosh = Number(prompt("Yoshingizni kiriting:"))
// if (yosh >= 18) {
//     console.log("Voyaga yetgan")
// } else {
//     console.log("Voyaga yetmagan")
// }


// //7
// let kun = Number(prompt("1 dan 7 gacha son kiriting:"))
// if (kun == 1) {
//     console.log("Dushanba")
// } else if (kun == 2) {
//     console.log("Seshanba")
// } else if (kun == 3) {
//     console.log("Chorshanba")
// } else if (kun == 4) {
//     console.log("Payshanba")
// } else if (kun == 5) {
//     console.log("Juma")
// } else if (kun == 6) {
//     console.log("Shanba")
// } else if (kun == 7) {
//     console.log("Yakshanba")
// } else {
//     console.log("Xato")
// }


// //8
// let son = Number(prompt("Uch xonali son kiriting:"))
// let qoldiq = son % 10
// if (qoldiq % 2 == 0) {
//     console.log("Juft")
// } else {
//     console.log("Toq")
// }


// //9
// let son = Number(prompt("Son kiriting:"))
// if (son > 0) {
//     son = son + 1
// } else {
//     son = son - 2
// }
// console.log(son)


// //10
// let son1 = Number(prompt("1-son:"))
// let son2 = Number(prompt("2-son:"))
// let son3 = Number(prompt("3-son:"))
// let sanoq = 0
// if (son1 > 0) {
//     sanoq++
// }
// if (son2 > 0) {
//     sanoq++
// }
// if (son3 > 0) {
//     sanoq++
// }
// console.log(sanoq)


// 3-BO'LIM

// //1
// let n = Number(prompt("n ni kiriting:"))
// let son = 1
// while (son < n) {
//     console.log(son)
//     son = son + 2
// }


// //2
// let n = Number(prompt("n ni kiriting:"))
// let son = 1
// let yigindi = 0
// while (son <= n) {
//     if (son % 2 == 0) {
//         yigindi = yigindi + son
//     }
//     son++
// }
// console.log(yigindi)


// //3
// let n = Number(prompt("Son kiriting:"))
// while (n > 0) {
//     let qoldiq = n % 10
//     console.log(qoldiq)
//     n = (n - qoldiq) / 10
// }


// //4
// let n = Number(prompt("n ni kiriting:"))
// let son = 1
// let kopaytma = 1
// while (son <= n) {
//     if (son % 2 != 0) {
//         kopaytma = kopaytma * son
//     }
//     son++
// }
// console.log(kopaytma)


// //5
// let son = 1
// while (son <= 50) {
//     if (son % 2 == 0) {
//         console.log(son)
//     }
//     son++
// }


// //6
// let matn = "Hello World"
// let son = 0
// while (son < matn.length) {
//     son++
// }
// console.log(son)


// //7
// let matn = prompt("Matn kiriting:")
// let son = matn.length - 1
// let teskari = ""
// while (son >= 0) {
//     teskari = teskari + matn[son]
//     son--
// }
// console.log(teskari)


// //8
// let son = 1
// while (son <= 20) {
//     if (son % 3 != 0) {
//         console.log(son)
//     }
//     son++
// }


// //9
// let son = Number(prompt("Son kiriting:"))
// let matn = String(son)
// console.log(matn.length)


// //10
// let matn = "abcdefghijklmnopqrstuvwxyz"
// let son = 0
// while (son < matn.length) {
//     console.log(matn.charAt(son))
//     son++
// }


// 4-BO'LIM

// //1
// let sonlar = [10, 20, 30, 40, 50]
// let yigindi = 0
// let son = 0
// while (son < sonlar.length) {
//     yigindi = yigindi + sonlar[son]
//     son++
// }
// console.log(yigindi / sonlar.length)


// //2
// let son = Number(prompt("Son kiriting:"))
// let yigindi = 0
// while (son > 0) {
//     let qoldiq = son % 10
//     yigindi = yigindi + qoldiq
//     son = (son - qoldiq) / 10
// }
// console.log(yigindi)


// //3
// let matn = prompt("Matn kiriting:")
// let sozlar = matn.split(" ")
// let yangi = ""
// let son = 0
// while (son < sozlar.length) {
//     let soz = sozlar[son]
//     if (soz.length > 0) {
//         yangi = yangi + soz[0].toUpperCase() + soz.slice(1)
//     }
//     if (son < sozlar.length - 1) {
//         yangi = yangi + " "
//     }
//     son++
// }
// console.log(yangi)


// //4
// let matn = prompt("Matn kiriting:")
// let sozlar = matn.split(" ")
// let son = 0
// while (son < sozlar.length) {
//     console.log(sozlar[son], sozlar[son].length)
//     son++
// }


// //5
// let matn = prompt("Matn kiriting:")
// let raqamlar = []
// let raqam = ""
// let son = 0
// while (son < matn.length) {
//     let belgi = matn[son]
//     if (belgi >= "0" && belgi <= "9") {
//         raqam = raqam + belgi
//     } else {
//         if (raqam != "") {
//             raqamlar.push(Number(raqam))
//             raqam = ""
//         }
//     }
//     son++
// }
// if (raqam != "") {
//     raqamlar.push(Number(raqam))
// }
// console.log(raqamlar)


// //6
// let talabalar = [
//     { ism: "Ali", yosh: 18 },
//     { ism: "Vali", yosh: 20 },
//     { ism: "Salim", yosh: 19 }
// ]
// let son = 0
// while (son < talabalar.length) {
//     talabalar[son].yosh = talabalar[son].yosh + 1
//     son++
// }
// console.log(talabalar)


// //7
// let talabalar = [
//     { ball: 80 },
//     { ball: 90 },
//     { ball: 70 }
// ]
// let yigindi = 0
// let son = 0
// while (son < talabalar.length) {
//     yigindi = yigindi + talabalar[son].ball
//     son++
// }
// console.log(yigindi / talabalar.length)


// //8
// let matn = prompt("Matn kiriting:")
// let son = 0
// let bor = false
// while (son < matn.length) {
//     if (matn[son] >= "0" && matn[son] <= "9") {
//         bor = true
//     }
//     son++
// }
// if (bor == true) {
//     console.log("Raqam bor")
// } else {
//     console.log("Raqam yo'q")
// }


// //9
// let sonlar = [1, 2, 3, 4, 5, 6, 7, 8, 9]
// let juft = []
// let son = 0
// while (son < sonlar.length) {
//     if (sonlar[son] % 2 == 0) {
//         juft.push(sonlar[son])
//     }
//     son++
// }
// console.log(juft)


// //10
// let sonlar = [1, 2, 3, 4, 5, 6, 7, 8, 9]
// let toq = []
// let son = 0
// while (son < sonlar.length) {
//     if (sonlar[son] % 2 != 0) {
//         toq.push(sonlar[son])
//     }
//     son++
// }
// console.log(toq)
