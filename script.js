// Js Assignment - 1  
// Introduction to JavaScript  

// 1. Open any website → right-click → Inspect → Console → type: document.title  
// Tried it on sheriyans.com and got 'Sheryians Coding School | Learn Coding in India'  

// 2. Try: alert("Hello from Sheryians!")  
alert("Hello from Sheryians!");

// 3. Write one line in your own words: “If HTML is skeleton, CSS is clothes — what is JS?”  
// HTML is the skeleton, CSS is the clothes and JS is the brain.

// 4. Write one example of where you’ve seen JS being used (like popup, animation, etc.)  
// I’ve seen JS on sheriyans.com creating animations and interactivity.  

// Goal: Observe what JS does on a webpage.  


// Linking JavaScript Files  

// 1. Create an HTML file and link a JS file  
// Linked successfully 👍🏻  

// 2. In app.js, write: console.log("Connected!");  
console.log("Connected!");

// 3. Move the script tag to the <head> section and see what happens.  
// Nothing happens because the script runs before the HTML loads.  

// 4. Try using defer:  
// <script defer src="script1.js"></script>  
// <script defer src="script2.js"></script>  
// Defer loads the JS file after HTML is parsed, so the DOM is ready when script runs.  

// Goal: Understand how to connect JS with HTML.  


// Running JS in Browser Console  

// 1. Open console and type: 2 + 2 → Output: 4  
// 2. Type: alert("Hi") → Shows popup "Hi"  
// 3. Type: prompt("Your name?") → Asks your name  
// 4. Type: let city = "Abohar"; city → Shows "Abohar"  


// Variables and Keywords (var, let, const)  

// 1. Declare your name using all three  
var a = "Sameer";  
let b = "Sheryians";  
const c = "School";

// 2. Try reassigning them  
a = "Sage";  
b = "Not Your College";  
// c = "Community"; // Not possible because const cannot be reassigned  

// 3. Create a variable inside curly braces using let and log it outside.  
{
  let manga = "Berserk";
}
// console.log(manga); // Error: manga is not defined (block scope)

// 4. Write 3 examples where const is useful  
const studentName = "Sameer";  
const discount = 25;  
const hoursInDay = 24;  


// Logging and Interaction (console, alert, prompt)  

let userName = "Sameer";  
let userAge = 20;  
let userCity = "Abohar";

console.log(userName);  
console.info(userAge);  
console.warn(userCity);

// Use prompt to take user’s name → alert a welcome message  
let userInput = prompt("Enter your name:");  
alert(`${userInput}, welcome!`);

// Log typeof of user’s input  
console.log(typeof userInput); // string  

// Try: let age = prompt("Enter age:"); console.log(age + 5); observe what happens.  
let inputAge = prompt("Enter age:");  
console.log(inputAge + 5); // Adds as string, e.g. "10" + 5 = "105"  

// Correct way using parseInt  
inputAge = parseInt(prompt("Enter age:"));  
console.log(inputAge + 5); // Adds correctly as number  


// Working with Strings  

let msg = "I love Sheryians";  

console.log(msg.slice(2, 6)); // "love"  
console.log(msg.split(" ")); // ["I", "love", "Sheryians"]  
console.log(msg.replace("love", "study at")); // "I study at Sheryians"  

let name1 = "Sameer";  
console.log(`Hey ${name1}, welcome to JS!`);  

console.log(msg.includes("love")); // true  


// Statements and Semicolons  

// 1. Remove semicolon and check if code still runs → Yes it runs  
// 2. Combine two statements in one line  
let d = 20; let f = 22; // Works fine  
// let d = 20 let f = 22 → Error  

// 3. Write 3 console.log statements without semicolons  
console.log("hello")  
console.log("hyy")  
console.log("hyy hello")  


// Comments  

// Single-line comment: My name is Sameer  

// Multi-line comment explaining what the code does  
// Taking input from user using prompt  
// Showing a welcome message using alert  
// And using template literals for dynamic text  

// Hide one console.log using comment  
// console.log("This is hidden");


// Expressions vs Statements  

// 1. 5 + 10 → gives 15 immediately  
// 2. let x = 10 → defines variable (statement)  
// Expression gives a value immediately, statement gives instruction.  

let y = (5 + 10) * 2;  
console.log(y); // 30  


// Data Types  

let userAge2 = 20;  
let fullName = "Sameer";  
let isStudent = true;  
let skills = ["JS", "HTML", "CSS"];  
let user = { city: "Abohar" };  
let emptyValue = null;  
let notAssigned;  
let symbolValue = Symbol("id");

console.log(typeof userAge2); // number  
console.log(typeof fullName); // string  
console.log(typeof isStudent); // boolean  
console.log(typeof skills); // object (array is also an object)  
console.log(typeof user); // object  
console.log(typeof emptyValue); // object (known JS bug)  
console.log(typeof notAssigned); // undefined  
console.log(typeof symbolValue); // symbol  

userAge2 = "20";  
console.log(typeof userAge2); // string (was number before)  

console.log(10 + "6"); // "106" → number + string = string  


// Special Values  

console.log(1 / 0); // Infinity  
console.log(0 / 0); // NaN  
console.log(Number("abc")); // NaN  
console.log(undefined + 1); // NaN  

// null = intentional empty value  
// undefined = value not assigned yet  


// Primitive vs Reference  

let num1 = 10;  
let num2 = num1;  
num2 = 6;  
console.log(num1, num2); // 10 6 (separate copies)

let obj1 = { name: "Harsh" };  
let obj2 = obj1;  
obj2.name = "Sheryians";  
console.log(obj1.name); // Sheryians (same reference)

// Primitive = each variable has its own copy  
// Reference = both variables point to same memory  

// Visual idea:
// Primitive → num1: 10 | num2: 6 (different boxes)
// Reference → obj1 & obj2 → same box


// Completed by: Sameer  
