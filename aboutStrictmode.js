// ~ Covers Section 1 of the Scrimba JS Deep Dive

"use strict";
// var supports hoisting
// console.log(age);
// var age = 26;
// console.log(age);

// var message = "hello world";
// var message = "hello again";

// browser - window
// server - global

// console.log(message);

// var console = 'hi'
// console.log("hi");

// console.log(area);
// // Temporal Dead Zone
// let area = 51;
// console.log(area);

// ~ const - using const to assign variables

// const originalPrice = 50;
// const percentOff = 20;
// const salePrice = originalPrice * (percentOff / 100);

// ~ var - using var to assign variables

// var originalPrice = 50;
// var percentOff = 20;
// var salePrice = originalPrice * (percentOff / 100);

// ~ let - using let to assign salePrice variable

// const originalPrice = 50;
// const percentOff = 20;
// let salePrice = originalPrice * (percentOff / 100);

// // rest of our program (maybe 100s of lines)

// console.log(salePrice);

// ~ Block Scoping matters
// var price = 20;
// var isSale = true;

// if(isSale){
//   var price = 20 - 2; 
//~ This variable doesn't only live inside the if-block it lives at the outside context too.
//   console.log('sale price', price);
// }
// console.log('price',price);
// The price vairable declared within the if-block shadows/overrides the other price variable present at global scope.

// ~ Template Literals
let usr = "Ayush";
// let message = "Hi " + usr + ", how are you ?"; 
// @ Replace the quotes with double quotes and place the whole string within ``

let message = `Hi ${usr}, how are you `;

const wt = 60;
const moonwt = `You weigh ${wt * 0.1656} kilograms on the moon`;
// console.log(moonwt);

// console.log(message);

// @ Need a text spanning multiple lines - How do we get a string go across 3 separate lines?
const threeLines = `This string 
spans across three 
separate lines of text.`
// console.log(threeLines);

// @ Naming Of Variables

const name = 'Jane';
const Name = 'Mark';
const NAME = 'Fred';

const COLOR_RED = '#f00';
// * Above holds values that developers must not manually change as well.

// console.log(name, Name, NAME);