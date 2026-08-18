// variable;---------------

// const name = "Arafat";
// let nm = "Mariam";
// nm = "Ahmad";
// nm = "Mariam";

// const mk = true;
// console.log(typeof mk);

// console.log(name);
// console.log(nm);

// multifly;---------------

// const five = 5;
// const fiftyFive = 57;
// const total = five * fiftyFive;
// console.log(total);

// const four = "45";
// const number = parseInt(four);

// console.log(number);
// console.log(typeof number);

// disscount;---------------

// let price = 22;
// let quantity = 5;
// let disscount = 5;
// let total = price * quantity - disscount;
// console.log(total);
// let number = 45;
// number += 5;
// console.log(number);
// const name = "Arafat";
// const age = 22;
// const country = "Bangladesh";
// const isStudent = true;
// console.log("Name : ", name);
// console.log("Age :", age);
// console.log("Country :", country);
// console.log(isStudent);

// const a = 44;
// const b = 66;

// if-------else---------------

// if (a > b) {
//   console.log("A is bigg");
// } else {
//   console.log("A is small");
// }

// const gpa = 50;

// if (gpa > 79) {
//   console.log("A+");
// } else if (gpa > 75) {
//   console.log("A");
// } else if (gpa >= 50) {
//   console.log("A-");
// } else {
//   console.log("Faill");
// }

// disscount;---------------

// const totalAmount = 5000;

// if (totalAmount > 3000) {
//   const discount = 40;
//   const discountAmount = (totalAmount / 100) * discount;
//   const payment = totalAmount - discountAmount;
//   console.log(payment);
// }

// ternary;---------------

// const tk = 10000;
// tk >= 2000 ? console.log("Rich") : console.log("Poor");

// const price1 = "4000";
// const price2 = 4000;

// if (price1 === price2) {
//   console.log("Yes");
// } else {
//   console.log("No");
// }

// const isRaining = true;

// if (!isRaining) {
//   console.log("Take an umrella");
// } else {
//   console.log("No");
// }

// const name = "Ahmad";
// const age = 22;

// if (name && age) {
//   console.log("Yes");
// } else {
//   console.log("No");
// }

// for------- loop---------------

// let num = 3;
// for (let i = 1; i <= 10; i++) {
//   if (i === 5) {
//     continue;
//   }
//   console.log(i);
// }

// let num = 3;
// for (let i = 1; i <= 10; i++) {
//   if (i % 2 === 0) {
//     continue;
//   }
//   console.log(i);
// }

// while------loop---------------

// let i = 0;
// while (i <= 50) {
//   console.log(i);
//   i++;
// }
let sum = 0;
let i = 1;

while (i <= 22) {
  if (i % 2 === 0) {
    sum = sum + i;
  }

  i++;
}

console.log(sum);
// do-while------loop---------------

// let i = 0;
// do {
//   console.log(i);
//   i++;
// } while (i > 8);
