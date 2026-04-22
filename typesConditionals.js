// ~ Covers Section 2 of the Scrimba JS Deep Dive
// if statements - evaluate boolean values
// const prefersDarkMode = false;
// const prefersSolarizedMode = true;

// if (prefersDarkMode) {
//   console.log('dark mode set!');  
//   document.body.style.background = 'black';
// } else if (prefersSolarizedMode) {
//    console.log('solarized mode set!'); 
//    document.body.style.background = 'palegoldenrod';
// } else {    
//   console.log('light mode set!');
//   document.body.style.background = 'ghostwhite';
// }
// const colorMode = 'dark';

// switch (colorMode) {
//   case "solarized":
//    console.log('solarized mode set!'); 
//    document.body.style.background = 'palegoldenrod';
//    break;
//   case "dark":
//     console.log('dark mode set!');  
//     document.body.style.background = 'black';
//     break;
//   default:  
//     console.log('light mode set!');
//     document.body.style.background = 'ghostwhite';
// }

// ~ Data Types In JavaScript

let message = 'Hi';
// console.log(typeof(message));
// console.log(typeof(globalThis));
// console.log(typeof(true));
// console.log(typeof(45));

// @ 1. Explicit type conversion - Telling JS that we want to change the types.

// ? Changing a number to string
// console.log(String(42));
// console.log(Boolean(message));

// @ Implicit Type conversion - Coercion

// console.log(typeof('1' * '2'));
// * Result is 2 a number
// console.log(typeof('10' + 20));
// * Result is 1020 a string

// @ Coercion

if (0) {
  // console.log('truthy value when coerced to Boolean');
  // * 'hello' string was coerced to true by JavaScript - it is a truthy value
} else {
  // console.log('falsy value when coerced to Boolean');
  // * 0 number was coerced to false by JavaScript - it is a falsy value
}

// @ Tips for working with falsy values

if (null === undefined) {
  // ! use == also
  // console.log('equals');
} else {
  // console.log('not equals');
}

// if(NaN === NaN){
// ? To fix the above behaviour
if(Boolean(NaN) === Boolean(NaN)){
  // console.log('equals');
}else{
  // console.log('not equals');
}

// console.log("Challenge 1:")
// console.log(!undefined); // true
// console.log(Boolean(NaN)); // false
// console.log(false === false); // true
// console.log(5 === "5"); // false
// console.log("Hello" == "hello"); // false

// console.log("Challenge 2:")
// console.log(Boolean(0)); // false
// console.log(Boolean("0")); // true
// console.log(Boolean("")); // false
// console.log(!null); // true
// console.log(!!"hello"); // true

// @ Shortening Conditionals
// const isAuthenticated = false;
// let cartItemCount = 0;

// if (isAuthenticated) {
//   // add item to cart
//   cartItemCount = 1;
// } else {
//   // tell user to login
// //   console.log("Please log in!");
//   cartItemCount = 0;
// }

// const cartItemCount = isAuthenticated ? 1 : 0;
// const cartItemCount = isAuthenticated ? 1 : console.log("Please Log In!");;
// console.log(cartItemCount);
/**
 * It defeats the purpose of using the ternary operator.
 * As when you want to perform an action instead of providing a value for our ternary to resolve.
 */

// const age = 20;

// let greeting;

// if (age < 10) {
//   greeting = "Hey there"; 
// } else if (age > 18) {
//   greeting = "Greetings";  
// } else if (age > 10) {
//   greeting = "What's up?";  
// } else {
//   greeting = "That's an interesting age!";  
// }
// console.log(greeting);

// const greeting = age < 10 ? "Hey there" : "That's an interesting age!";
// console.log(greeting);

// ~ Ternaries Challenge
// Challenge 1: Check if the user is allowed to add an "iPad" to its shopping cart. Write a ternary that sets the shoppingCart variable to "iPad" if the user is authenticated, and an empty string if the user isn't authenticated

// const isAuthenticated = true;
// const shoppingCart = isAuthenticated ? "iPad" : "";

// console.log("shoppingCart: ", shoppingCart);


// Challenge 2: Check if user is old enough. Write a ternary that sets allowedAccess to true if the age is 18 or more, or false if not
// const age = 20;
// const allowedAccess = age > 18 ? true : false;

// console.log("allowedAccess: ", allowedAccess);

// ~ Logical Operators
// const result = 'Reed' || '';
// console.log(result);

// const response = "Reed";
// const isEmailVerified = false;

// let username;

// if (response) {
//   if (isEmailVerified) {
//     username = response;
//   }  
// } else {
//   username = "guest";
// }
// console.log(username);

// ? The above code could be written as following for being more concise

// const email = isEmailVerified && 'reed@gmail.com';
// console.log(email);

// const username = isEmailVerified && response || "guest";
// console.log(username);

/* Challenge 1: Let's say you're building Reddit. Only users that are either moderators or have reached a certain karma threshold are allowed to upvote. */

const karma = 143;
const isModerator = true;

// first use a ternary to set hasEnoughKarma to true if karma is above 100. If not, set it to false
let hasEnoughKarma = karma > 100 ? true : false;

//  set the value of canUpvote with short-circuiting (using hasEnoughKarma and isModerator)
// let canUpvote = hasEnoughKarma || false; //! This is wrong

let canUpvote = isModerator || hasEnoughKarma; //* Either one needs to be working

// console.log("canUpvote:", canUpvote);


/* Challenge 2: Let's say that only moderators who have enough karma are allowed to delete posts.  How would you set the canDelete variable */

// set canDelete to true if both hasEnoughKarma and isModerator is true
let canDelete = hasEnoughKarma && isModerator; 

// console.log("canDelete:", canDelete);

// Challenge 3: what is the value of user? What if you switch the hasValidEmail variable to false? What if the response is empty?
/**
 * * Remember that if any operand is true or truthy OR operator resolves to true and short-circuits the expression to that operand's value.
 * ? AND operator allows for multi-codition evaluation, if AND operator gets false/falsy value as first operand it resolves it immediately to false.
 * # Parenthesis takes the highest precedence.
 */
const response = ""; //? falsy value
const hasValidEmail = true; //? falsy value
const user = hasValidEmail && (response || "guest"); //? falsy && (falsy || truthy)
// console.log("user: ", user);

// ~ Miscellanous

// console.log(NaN === NaN); // false

// console.log(NaN);
// console.log(typeof(NaN));
// console.log(Boolean(NaN));

// console.log(isNaN("hello")); // true 
// console.log(Number.isNaN("hello")); // false
/**
 * @ Following is the elaborative description
 * * isNaN() is a global function and by its virtue it parses the value given to it to a number using the ToNumber abstract operation which when passed with say "hello" string value it invokes the StringToNumber abstract operation that rcognises that given string literal is a list of neither integers, decimals or any numeric type, its a list of errors by virtue of definition of the list specification type, thus StringToNumber returns NaN to the ToNumber operation that by virtue of throw completion returns that NaN to the isNan() function which by definition returns true.
 * ? Whereas Number.isNan() by definition immediately when receives a not a number value returns false and is basically a method of the Number global object which gets created and initialized by the Number constructor. So the isNan() function of the Number object differs from the global isNan() function as it does not convert its argument to a number before determining whether it is NaN or not.
 * 
 * @ Brief description
 * # isNaN(x) — coerces x to a Number first via ToNumber, then checks. So isNaN("hello") returns true — not because "hello" is NaN, but because converting it produces NaN. Unreliable for type-safe checks.
 * * Number.isNaN(x) — no coercion. Returns true only if x is literally of type Number AND is NaN. Everything else returns false. Use this always.
 * ? In production code, always use Number.isNaN(). The global isNaN() is a legacy function with footgun behavior.
 */

// console.log(NaN !== NaN); // returns true