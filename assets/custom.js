// const mostExpensiveProduct = (product) => {
//   let keys = Object.keys(product);
//   let values = Object.values(product);
//   let heistPrice = 0;
//   let expensiveProduct = "";

//   for (let key of keys) {
//     if (heistPrice < product[key]) {
//       heistPrice = product[key];
//       expensiveProduct = key;
//     }
//   }
//   return expensiveProduct;
// };

// console.log(
//   mostExpensiveProduct({
//     pen: 30,
//     book: 450,
//     mobile: 120000,
//     mouse: 1200,
//     laptop: 60000,
//     dekstop: 90000,
//   }),
// );

// const calculateBill = (amount, taxRate = 0.05) => {
//   const totalBill = amount + amount * taxRate;
//   return totalBill;
// };

// console.log(calculateBill(1000));
// console.log(calculateBill(1000, 0.1));

// const buildProfileCard = (user) => {
//   let name = user.name;
//   let title = user.title;
//   let company = user.company;

//   return `${name}
// ${title} at ${company}`;
// };
// console.log(
//   buildProfileCard({
//     name: "Arif",
//     title: "Developer",
//     company: "Programming Hero",
//   }),
// );

// const getLowestPrice = (prices) => {
//   const mostMinPrice = Math.min(...prices);
//   return mostMinPrice;
// };
// console.log(getLowestPrice([340, 120, 560, 90]));

// const swapValues = (a, b) => {
//   return ([a, b] = [b, a]);
// };

// console.log(swapValues(5, 10));

// const getEmployeeDept = (employee) => {
//   let {
//     job: { title, department },
//   } = employee;

//     console.log(title, department);
//   return { title, department };
// };

// console.log(
//   getEmployeeDept({
//     name: "Nadia",
//     job: { title: "PM", department: "Product" },
//   }),
// );

// const promoteEmployee = (employee, newTitle) => {
//   console.log(employee);

//   return {
//     ...employee,
//     title: newTitle,
//   };
// };

// console.log(
//   promoteEmployee({ name: "Rafi", title: "Junior Dev" }, "Senior Dev"),
// );

// const sumAllPrices = (prices) => {
//   let sum = 0;
//   for (const price of prices) {
//     sum = sum + price;
//   }
//   return sum;
// };

// console.log(sumAllPrices([100, 250, 75, 75]));

// const getManagerName = (employee) => {
//   console.log();
//   return employee?.manager?.name;
// };

// console.log(getManagerName({ name: "Mim", manager: { name: "Tanvir" } }));
// console.log(getManagerName({ name: "Mim", manager: {} }));

// const splitFirstRest = (arr) => {
//   const [first, ...rest] = arr;
//   return { first, rest };
// };

// console.log(splitFirstRest([10, 20, 30, 40]));

// const cloneAndUpdate = (arr, index, newValue) => {
//   console.log(arr);

//   return arr.map(() => {
//     return [5, 99, 15];
//   });
// };
// console.log(cloneAndUpdate([5, 10, 15], 1, 99));
