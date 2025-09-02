// console.log("Hello World!");

//Variables
// var laptop = "MacBook";

// let laptop;
// laptop = "MacBook";

// laptop = "Lenovo";

// //constant variable
// const FULL_NAME = "Leroy Agulu";
// const PI = 3.14;

//Data Types
//1)Primitive Data Types
// String, Number, Boolean, Undefined, Null
//2)Reference(Non-primitive) Data Types
// Arrays, Objects, Functions

//1.1)String
// let name = "Leroy Agulu";
// // Create a variable called mySchool and assign the name of your school to it.
// let mySchool = "ABC High School";
// // console.log(mySchool);
// // 1.2)Number
// let age = 20;
// let height = 5.9;
// let balance = -1000.5;
// // Create a variable called myAge and assign your age to it.
// let myAge = 25;
// // 1.3)Boolean
// let isProfessor = true;
// let isStudent = false;``
// // Create a variable called likeHTML and assign a boolean value to it.
// let likeHTML = false;
// //1.4)Undefined
// let grade;
// //1.5)Null
// grade = null;

//2.1)Array(List)
// let color1 = "Gold";
// let color2 = "Green";
// let color3 = "Blue";

// let colors = ["Gold", "Green", "Blue", "Red", "Black"];

// console.log(colors[0]); // Gold
// colors[3] = "Purple";   // Update the 4th element to "Purple"
// colors[5] = "Yellow";
// colors.push("Pink");
// console.log(colors);
// console.log(colors.length); // 6

// 2.2)Object
// let fName = "Leroy";
// let age = 10;
// let isStudent = true;

// let student = {
//     fName : "Leroy",
//     age : 10,
//     isStudent : true,
// };

// console.log(student.fName);
// console.log(student[fName]);

// Practice
//Create a list of your top 3 favorite foods and store it in an array.
// let favouriteFoods = ["hamburger", "noodles", "pizza"];
//Console log the length of the list/array.
// console.log(favouriteFoods.length);
//Update noodles to icecream
//Add french fries to the end of the list/array.
//Console log the length of the list/array again.

//Create an object called movie with the following keys/properties:
//title, genre, rating
//Console log the value of the genre property.

// Functions or Methods

// // function
// function greet() {
//   console.log("Good morning!");
//   console.log("Good afternoon!");
//   console.log("Good evening!");
//   console.log("Good night!");
//   console.log("Goodbye!");
//   console.log("-----------------------");
// }

// // function call
// greet();

// // Create a function called say that will console.log your name and hello world.
// function say() {
//   console.log("Leroy");
//   console.log("Hello World");
// }
// say();

// fName is the parameter of a function
function greet(fName) {
  console.log("Good evening " + fName);
}

// Presley is the argument
// greet("Presley");

// Modify the say function and add a parameter called fName, instead of console logging your name (leory),
// console log this fName, and call the function with your name as the argument
function say(name1, name2) {
  console.log(name1);
  console.log("Hello World");
  console.log(name2);
}

let person1 = "Presley";
let person2 = "Leroy";
// say(person1, person2);



// Assignment - Create a parameterized function called displayFoodInfo which takes in
// two parameters food1 and food2
// inside the function, console log the values of food1 and food2
//Make sure to call the function with the appropriate arguments

function displayFoodInfo(food1, food2) {
  console.log(food1);
  console.log(food2);
}
let food1 = "hamburger"
let food2 = "noodles"
displayFoodInfo(food1, food2);