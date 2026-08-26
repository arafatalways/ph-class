// ---------------- Problem solve without function ----------------
// let number = 75;
// if (number % 2 === 0) {
//   console.log("It's evene number");
// } else {
//   console.log("It's odd number");
// }

// const numArray = [1, 2, 3, 4, 5, 6, 7];
// for (const num of numArray) {
//   sum = sum + num;
//   console.log(num);
// }
// console.log(sum);

// ---------------- Problem solve with function ----------------
// function checkEvenOrOdd(num) {
//   if (num % 2 === 0) {
//     return "Even number";
//   } else {
//     return "Odd number";
//   }
// }

// console.log(checkEvenOrOdd(23));
// console.log(checkEvenOrOdd(88));

// const array = [9, 7, 4, 5, 3, 6, 34, 56];
// function checkSum(numbers) {
//   let sum = 0;
//   for (const num of numbers) {
//     sum = sum + num;
//   }
//   return sum;
// }
// console.log(checkSum(numArray));
// console.log(checkSum(array));

// let num = 9;
// function numArray(numbers) {
//   let sum = 0;
//   for (let i = 1; i <= numbers; i++) {
//     sum = sum + i;
//   }
//   return sum;
// }
// console.log(numArray(6));
// console.log(numArray(5));

// let num = 9;
// let sum = 1;

// for (let i = 1; i <= num; i++) {
//   sum = sum * i;
//   console.log(i, sum);
// }
// console.log(sum);

// let num = 5;
// function checkMultifly(number) {
//   let sum = 1;

//   for (let i = 1; i <= number; i++) {
//     console.log(i);
//     sum = sum * i;
//   }
//   return sum;
// }

// console.log(checkMultifly(num));
// console.log(checkMultifly(7));

// -------- FizzBuzz ----------

// let num = 5;
// function fizzBuzz(number) {
//   for (let i = 1; i <= number; i++) {
//     console.log(i);
//     if (i % 3 === 0 && i % 5 === 0) {
//       console.log("FizzBuzz");
//     } else if (i % 3 === 0) {
//       console.log("Fizz");
//     } else if (i % 5 === 0) {
//       console.log("Buzz");
//     } else {
//       console.log(i);
//     }
//   }
//   return number;
// }

// console.log(fizzBuzz(num));
// console.log(fizzBuzz(15));

// let str = "I Love Mom";

// function reverseWord(word) {
//   let reverse = "";
//   for (let i = word.length - 1; i >= 0; i--) {
//     reverse = reverse + word[i];
//   }
//   return reverse;
// }

// console.log(reverseWord(str));
// console.log(reverseWord("Mariam is my queen."));

// const str = "I Love Mom";
// const totalWords = str.split(" ");
// console.log(totalWords.length);

// function stri(name) {
//   const splitStr = name.split(" ");
//   const length = splitStr.length;
//   return length;
// }
// console.log(stri(str));
// console.log(stri("My mom is sweet"));

// const numbers = [1, 6, 4, 9, 2, 13, 57];
// let sum = 0;

// for (let i = 0; i < numbers.length; i++) {
//   sum = sum + numbers[i];

//   console.log(numbers[i]);
// }
// const avg = sum / numbers.length;
// console.log("Total =>", sum);
// console.log("Avarage =>", avg);

// function checkAvg(numberArr) {
//   let sum = 0;

//   for (let i = 0; i < numberArr.length; i++) {
//     sum = sum + numberArr[i];

//     console.log(numberArr[i]);
//   }
//   const avg = sum / numberArr.length;
//   console.log("Total =>", sum);
//   console.log("Avarage =>", avg);
//   return avg;
// }

// console.log(checkAvg(numbers));
// console.log(checkAvg([10, 20, 30]));

// const array = [12, 45, 67, 89, 90, 80, 33, 22];
// let thirty = 30;

// for (let i = 0; i < array.length; i++) {
//   if (array[i] > thirty) {
//     console.log(array[i], "Greater than thirty");
//   }
// }

// function checkGreaterNum(numArray, thirty) {
//   let emptyArray = [];

//   for (let i = 0; i < numArray.length; i++) {
//     if (numArray[i] > thirty) {
//       let push = emptyArray.push(numArray[i]);
//       console.log(numArray[i], push);
//     }
//   }
//   return emptyArray;
// }

// console.log(checkGreaterNum(array, 40));
// console.log(checkGreaterNum([12, 22, 33, 11, 21, 10, 1, 65, 686, 49], 30));

// let arafat = {
//   name: "Arafat",
//   child: "Abdullah",
//   wife: "Mariam",
//   everyone: 7,
//   age: 22,
// };

// console.log(arafat.name);
// console.log(arafat["name"]);

// function obj(arafat) {
//   for (let object in arafat) {
//     console.log(object);
//   }

//   for (let object in arafat) {
//     console.log(arafat[object]);
//   }
//   for (let object in arafat) {
//     console.log(object, ":", arafat[object]);
//   }

//   let objCount = Object.keys(arafat).length;
//   console.log("Total Properties :", objCount);

//   let hasOwnProperty = arafat.hasOwnProperty("email");
//   console.log("Has email :", hasOwnProperty);
// }

// obj(arafat);

// const array = [1, 2, 34, 56, 77, 87, 99];
// const sumOfEven = [];
// let sum = 0;

// for (let num = 0; num < array.length; num++) {
//   if (array[num] % 2 === 0) {
//     sumOfEven.push(array[num]);
//     sum = sum + array[num];
//   }
// }

// console.log(sumOfEven, sum);

// const array = [1, 2, 34, 56, 77, 87, 99];
// const allEvenNumbers = [];

// function evenNumbers(array) {
//   for (let i = 0; i < array.length; i++) {
//     if (array[i] % 2 === 0) {
//       allEvenNumbers.push(array[i]);
//     }
//   }
//   return allEvenNumbers;
// }

// function sumOfEven(allEvenNumbers) {
//   let sum = 0;
//   for (let num of allEvenNumbers) {
//     sum = sum + num;
//   }

//   return sum;
// }

// const even = evenNumbers(array);
// console.log(even);

// console.log(sumOfEven(allEvenNumbers));
