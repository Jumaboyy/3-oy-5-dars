// ===== 1-misol =====

// function getUserInfo(user) {
//   return `Foydalanuvchi ismi: ${user.name}, yoshi: ${user.age}`;
// }

// const user = { name: "Ali", age: 25 };
// console.log(getUserInfo(user));

// ===== 2-misol =====

// function addTax(product){
//     const addTax=0.12;
//     const priceWithTax = product.price*(1+addTax);
//     return `Name: ${product.name}, Price: ${product.price} priceWithTax:${priceWithTax}`;
// }
// const product = {name:"Telefon", price : "1000"};
// console.log(addTax(product));


// ===== 3-misol =====

// function carInfo(car){
//     return `Bu ${car.color} rangli ${car.model} ${car.year}-yil`;
// }

// const car = {model: "Cobolt", year: "2022", color: "oq"};

// console.log(carInfo(car));


// ===== 4-misol =====

// function hasEmail(user) {
//   return !!user.email;
// }

// const user1 = {name:"Jumaboy", email:'jumaboynematov280@gmail.com'};
// const user2 = {name:"Jumaboy"};
// console.log(hasEmail(user1));
// console.log(hasEmail(user2));


// ===== 5-misol =====

// const employees = {
//   name: "Ali",
//   salary_1: 1200,
//   name: "Vali",
//   salary_2: 1700,
// };
// function getTotalSalary(employees) {
//   return employees.salary_1 + employees.salary_2;
// }
// console.log(getTotalSalary(employees));


// ===== 6-misol =====

// function calculateSpeed(car) {
//     const speed = car.distance / car.time;
//     return `Model: ${car.model}, distance: ${car.distance}, Time: ${car.time}, Speed: ${speed}`;
// }

// const result = calculateSpeed({ model: 'Cobalt', distance: 150, time: 3 });
// console.log(result);


// ===== 7-misol =====

// function calculateWorkTime(worker){
//     const houseWorked =worker.end-worker.start
//     return `Name: ${worker.name}, Start: ${worker.start}, End: ${worker.end}, HouseWorked: ${houseWorked}`; 
// }
// const result1 = calculateWorkTime({name:'Ali', start:9, end:18,});
// const result2 = calculateWorkTime({name:'Vali', start:9, end:16,});
// console.log(result1)
// console.log(result2)


// ===== 8-misol =====

// function calculateVolume(cube){
//     cube.volume = Math.pow(cube.side, 3);
//     return cube;
// }

// const result = calculateVolume({side : 3})
// console.log(result)


// ===== 9-misol =====

// function isPasswordStrong(user) {
//     const isStrong = user.password.length >= 8;

//     return `Username: ${user.username}, Password: ${user.password}, isStrong: ${isStrong}`;
// }

// const result1 = isPasswordStrong({ username: 'Ali', password: '12345678' });
// const result2 = isPasswordStrong({ username: 'Vali', password: '12345' });

// console.log(result1)
// console.log(result2)


// ===== 10-misol =====

// function calculateBithYear(person){
//     const bithYear = 2025-person.age
//     return `Name: ${person.name}, Age: ${person.age}, BirthYear: ${bithYear}`
// }
// const result = calculateBithYear({name:'ALi', age:20})
// console.log(result)


// ===== 11-misol =====

// function updateUser(user) {
//     if (Object.isFrozen(user)) {
//         return "Object is frozen";
//     }
//     return "Object is not frozen"; 
// }

// const user = Object.freeze({ name: "Ulug'bek", age: 20 });
// console.log(updateUser(user));

// const unfrozenUser = { name: "Ali", age: 25 };
// console.log(updateUser(unfrozenUser));


// ===== 12-misol =====

// function checkFrozenStatus(model) {
//     if (Object.isFrozen(model)) {
//         return "Frozen";
//     }
//     return "Not frozen";
// }

// const car = Object.freeze({ model: "Malibu" });
// console.log(checkFrozenStatus(car));


// ===== 13-misol =====

// function addProperty(obj, key, value) {
//     if (Object.isSealed(obj)) {
//         return "Cannot add new property";
//     }
//     obj[key] = value;
//     return obj;
// }

// const person = { name: "Ali" };
// Object.seal(person);
// console.log(addProperty(person, "age", 25));

// ===== 14-misol =====

// function isItSealed(obj) {
//     if (Object.isSealed(obj)) {
//         return "Sealed";
//     }
//     return "Not sealed";
// }
// const car = { model: "Malibu", year: 2025 };
// const car1 = Object.seal({ model: "Onix", year: 2020 });
// console.log(isItSealed(car));
// console.log(isItSealed(car1));

// ===== 15-misol =====

// const book = { title: "JS Fundamentals", author: "Mirzo" };
// function checkProperty(obj, key){
//     return key in obj;
// }

// const result = checkProperty(book, 'author');

// console.log(result)