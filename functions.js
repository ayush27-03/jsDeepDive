// ~ Covers Section 3 of the Scrimba JS Deep Dive

// ? Let's say we're developing a chat applicaation - it is worthless if users can't send messages back and forth.
// @ How can we create a function which displays a message from either one of the user
const user1 = "Reed";
const user2 = "Doug";

function sendUserMessage(user, text) {
  // console.log(`User ${user} says: ${text}`);
}

// sendUserMessage(user1, "Hey there");
// sendUserMessage(user2, "What's Up");

// alert();
// prompt();

// function echo(input) {
//   let greeting;  
//   console.log(input);  
// }

// console.log(greeting); //? greeting is not defined.
// echo(42);

// ? Following shows us that we can use input passed directly to functions through arguments as well as through variables and data in any outer scope.
// let greeting = "Hi";  

// function echo(input) {
//   console.log(`${greeting} ${input}`);  
// }

// echo(42);

// ? Following tells us how returning from a function gives more readable code and by default no-return gives `undefined`.
// function echo(input, greeting) {
// //  return `${greeting} ${input}`;  
//  `${greeting} ${input}`;  
// }

// const result = echo(42, "Hi");
// console.log(result);

// ~ Closures

/**
 * Let's say we're building a social media app like twitter or facebook
 * and we want each user to be able to like different posts in it, let's say we have initially a variable
 * likeCount to keep track of it and a function to update the number of likes.
 * ! We face a problem that since likeCount is not in any function and is instead at global scope.
 */

// let likeCount = 0;
// ! A global variable can be used and changed by any other bit of code or function in our app.

// function handleLikePosts(){
//   likeCount += 1;
// }
// console.log('like count:', likeCount);
// handleLikePosts();

// ? SO instead let's get everything to function scope.

// function handleLikePosts() {
  //   let likeCount = 0;
//   likeCount += 1;
//   console.log('like count:', likeCount);
// }
// handleLikePosts();

// * Now the users can get the likecount's value as they can now like the posts as many times as they want, the following is its simulation.

// handleLikePosts();
// handleLikePosts();
// handleLikePosts();
// handleLikePosts();
// handleLikePosts();

// ? We only see 1 displayed for all executions done above.

/**
 * This is hppening because everytime we run the function we're
 * recreating the variable likeCount and it is getting initialized to 0.
 * * We need something to preserve remember the like count between function calls.
 * ? What if we tried putting another anonymous/named inner function, that is going to be responsible for incrementing the likeCount variable.
*/

// function handleLikePosts() {
//   let likeCount = 0;
//   function addLike(){
//       likeCount += 1;
//     }
//     addLike();
//   console.log('like count:', likeCount);
// }
// handleLikePosts();
// handleLikePosts();
// handleLikePosts();

/**
 * ? Still after doing the inner function thing we're having the same result as before. 
 * * Now how about instead of calling addLike within its enclosing function, what if we call it outside of the function.
 * JS allows functions to be used like any other value as a function can be returned by any other function.
 * * Now if we can return a function from another function we can put it in a variable as well. 
 */

// function handleLikePosts() {
//   let likeCount = 0;
//   return function addLike(){
//     likeCount += 1;
//     return likeCount
//   }
  // addLike();
  // console.log('like count:', likeCount);
// }
// const like = handleLikePosts();
// console.log(like());
// console.log(like());
// console.log(like());

/**
 * ? How did we preserve the value of likeCount variable between function calls ?
 * * First the handleLikePosts function is executed when we call it, this creates an inner function addLike() and this function, which has access to any variables that are declared in the outer scope
 * * The inner function closes over the likeCount variable and can access it within its body and be able to make changes to it. Now since we returned addLike(), we're able to call it outside the scope that it was defined in.
 * * When like() finishes running, normally the expectation would be that all of its variables to be garbage collected, that is removed from memory. 
 * * But what's the reason for this to not happen? What keeps likeCount variable around after the handleLikePosts() has been executed.
 * @ The reason for this is called closure. Since the inner function instance is still alive and assigned to like variable
 * @ The closure is what's preserving the likeCount variable that it's closing over.
 * ? Closure is a special property that is present specially for functions. One needs to better understand how JS treats variables.
 * ? Variables that are normally created,how long do variables stick around ? 
 * ? Global variables live until the program's thrown away local variables have short lives, they're created when the function's invoked
 * ? and deleted when the function is finished. Earlier likeCount was just a local variable of handleLikePost, so it gets created the
 * ? function was run and destroyed once it finished executing, since we're returning the inner function from the outer one, the inner
 * ? function closes over likeCount and by virtue of closure keeps the likeCount variable alive.
 * * Allows us to dynamically make changes to it, and we can even increment likeCount with a dynamic value. We can even pass an argument
 * * handleLikePosts(arg) to determine how many times we could like a post in our app, hence closures keeps variables alive, they're not
 * * just static. They're a direct link, a preservation of the variable itself. So closures can actually make or updates to these
 * * variables over time. There are 2 criteria for something to be a closure.
 * @ First closures are a property of JavaScript functions alone. Only JS functions have closures, no other data type.
 * @ Second to observe a closure you must execute or call a function in a different scope than where function was originally defined.
 * @ Closures matters because they allow us to remember values which is very powerful. 
 * @ Whenever needed to keep a value separate from other values - use function to keep track of data over time with the help closures.
 */

// Challenge: Write a countdown function with a hard-coded starting number inside closure
// Stretch goal: Write a countdown function that can count from a provided number,
// with a provided step

// Start

/*
function countdown(countFrom, step) {
  let startingNum = countFrom;
  return function(){
    startingNum -= step;
    return startingNum;
  }
}
*/
// const countingDown = countdown(11, 1);

// console.log(countingDown());
// console.log(countingDown());
// console.log(countingDown());

// accept in celsius and answer in fahreneit

// function convertTemperature(celsius, decimalPlaces){
  //   const fah = celsius * 1.8 + 32;
//   return Number(fah.toFixed(decimalPlaces));
// }

// console.log(convertTemperature(21));
// ! 69.80000000000001 -> a problem while displaying it to users
// @ Control decimal places with decimalPlaces arguments.
// console.log(convertTemperature(21, 1));

// @ Suppose we've used the function already and haven't yet added a 2nd argument as we see the problem later.
// ? If in most cases we want to round to a certain numberof decimal places, we can make it a default value within the function.
function convertTemperature(celsius, decimalPlaces){
  // default conditional
  // if(!decimalPlaces){
  //   decimalPlaces = 1;
  // }

  // * short circuit of above conditional;
  // decimalPlaces = !decimalPlaces ? 1 : decimalPlaces;
  //? The above is not that efficient use OR conditional
  
  // decimalPlaces = decimalPlaces || 1;

  // ? If decimalPlaces is a falsy value or argument is not provided we can set it to 1.
  // ? The problem is that 0 is falsy value and when coerced to a boolean it becomes false.

  // const fah = celsius * 1.8 + 32;
  // return Number(fah.toFixed(decimalPlaces));
}
/**
 * * Another problem with this approach is what if we don't want any decimal places ?
 * * and instead want integer values. You got to provide 0 argument.
 */
// console.log(convertTemperature(21, 0));
// ! Still returns 69.8. The problem is the working of the short-circuiting statement.

// @ What is the better way then for arguments not provided or false values passed as arguments?
// * We use the default function value feature arrived in ES6.
// ? It enables us that if an argument isn't provided and therefore the value is undefined within the function instead default value for that parameter would be used.

// function convertTemperature(celsius, decimalPlaces = 1) {
//   const fahrenheit = celsius * 1.8 + 32;
//   return Number(fahrenheit.toFixed(decimalPlaces));
// }

// console.log(convertTemperature(21, 0));

// ~ Arrow functions
/**
 * ~ Since they have a fat arrow syntax hence are said arrow functions.
 * ~ Arrow functions make it more readable and easier for functions to write.
 */

// const username = 'john';

// function capitalizeName(name){
  //   return `${name.charAt(0).toUppercase()}{${name.slice(1)}}`;
  // }

// const capitalize = name =>`${name.charAt(0).toUpperCase()}${name.slice(1)}`;

// console.log(capitalize(username));

// ? we can make capitalize Name as function expression by assigning the function declaration to a variable identifier.
// ? Since we're now using the identifier we can drop the function's name.
// @ Alway remember returning nothing/default return value of a function is undefined.
// * If you got 1 parameter you can easily drop the parenthesis around it.
// * We can do implicit return, means explicit return keyword doesn't work with arrow functions as by default we ain't have a curly brace function body with an arrow function.
// # Remember that implicit return only works for a single expression.

// function greeting(name, callback){
//   return callback(capitalize(name));
// }

// const result = greeting(username, name =>`Hi there, ${name}!`);

// console.log(result);

// ? Passing one function as a parameter to another function - higher order functions. All Callback functions are higher order functions.
// ? Simplified above code using shorthands by removing traditional parenthesis and putting entire function call in the entire same line.

//~ Arrow Functions Scrimba Challenge

// Challenge: Rewrite your first function from a previous challnge to be an arrow function. 
// Stretch goal: Rewrite counting down closure in arrow function form. 

// Challenge start 
// const splitBill = (amount, numPeople)=>`Each person needs to pay ${amount / numPeople}`;

// console.log(splitBill(10, 2));
// console.log(splitBill(10, 4));
// console.log(splitBill(10, 5));

// Stretch goal start
// const countdown = (startingNumber, step) => {
//   let countFromNum = startingNumber + step;
//   return () => countFromNum -= step;
// }
//@ This is my self-debugging to understand how closures and arrow functions work together.
// console.log(typeof(countdown));

// const countingDown = countdown(3, 1);
// console.log(typeof(countingDown));

// console.log(countingDown());
// console.log(countingDown());
// console.log(countingDown());


/**
 * * I can't decipher how to use implicit return for this. The hints for that say the following.
 * ? Arrow functions follow the same pattern
 * @ const arrowFuncName = argument => "This will be returned"
 * ? For stretch goal your closure arrow function needs to return an anonymous arrow function
 * # Finally I was able to decipher how to combine closure and arrow functions.
 */

// ~ Partial Application For Single-Responsibility Functions

// function handleLikePost(step) {
//   let likeCount = 0;
//   return function addLike() {
//     likeCount += step;
//     return likeCount;  
//   }
// }

// const doubleLike = handleLikePost(2);

// console.log(doubleLike());
// console.log(doubleLike());
// console.log(doubleLike());

/**
 * * Point is that step's value is also stored consistently for subsequent function calls.
 * ? As every time when the function was called, as we were saving the step value 
 * @ This approach to using higher-order functions to preserve data through closures is called partial application.
 * * Partial application refers to the fact that we're applying some of the arguments of the function and waiting for the rest of the arguments.
 * # Taking up from the social media app's example as we were tracking the likes, before that we need user's posts and comments to like them.
 */

// @ So we create a function that enables us to combine a URL and a route to be able to fetch data from to get posts and comments
/*
// ! Remove the big multi-line comment block to unblock the code
function getData(baseUrl){
  return function(route){
    return function(callback){
      fetch(`${baseUrl}${route}`)
      .then(response => response.json())
      .then(data => callback(data)); 
    }
    
    // ! Below are earlier lines don't remove them 
    // fetch(`${baseUrl}${route}`)
    // .then(response => response.json()) //? callback to get back data
    // .then(data => console.log(data)); //? callback to resolve the data
  }
}

// getData('https://jsonplaceholder.typicode.com', '/posts');
// getData('https://jsonplaceholder.typicode.com', '/comments');

// getData('https://jsonplaceholder.typicode.com');

const getSocialMediaData = getData('https://jsonplaceholder.typicode.com');

// getSocialMediaData('/comments')
// console.log(`Now there is no need of baseURL \n`)
// getSocialMediaData('/posts')

const getSocialMediaPosts = getSocialMediaData('/posts');
const getSocialMediaComments = getSocialMediaData('/comments');

getSocialMediaPosts(posts => {
  posts.forEach(
    post => console.log(post.title)
    // # In real world we would display them in our app.
  );
});
*/

/**
 * * Since the social media app depends on posts and likes, the getData function is to be called multiple times.
 * # So the benefit of partial order functions is that they let us have functions
 * ? with certain values that are preserved like we saw with the step argument pass to handleLikePost().
 * @ Partial application allows us to write better code by giving functions single responsibilities.
 * * Using Partial application when we lock in the base URL value through a closure we get a more clearly defined single responsibility for the getData() function.
 * # That gives us a more clear name, as now getSocialMediaData does exactly what it says.
 * ? The partially applied getSocialMediaData function can now be used for as many as routes as we need.
 * @ Fundamentally with a partially applied function you pass some arguments in and you get back a function that locks those values in place through a closure and you can call it with some other data.
 * * In other words a partially applied function reduces the total number of arguments for a function.
 * # This can be extended even further, right now we're just logging the data to the console. In a social media app we're required to show data to the users.
 * ? We can extend the current partially applied function to accept a callback(see at the point where we're logging now) and display the comment/post data.
 * @ We can add an inner anonymous function and fetch the data within it and return it. We pass the resulting data to the callback to be able to manipulate it.
 * * Now instead of getting data using the getSocialMediaData with the routes, we get a returned function that takes a callback. So we assign the inner function(which we're getting when we're calling socialMediaData) to a new variable getSocialmediaPosts and same for comments.
 * # Now we can pass a callback function to both of these new functions. As of now we're getting both of their data in the form of arrays so we can iterate over the data
 * ? Finally down below is how the partially applied function looks like when we use arrow functions. But understand and read the one which is more readable to you.
 * @ Partial applications improve the role of functions their reusability and separation of concerns.
 */

const getData = baseUrl => route => callback =>    
    fetch(`${baseUrl}${route}`)
      .then(response => response.json())
      .then(data => callback(data));     


const getSocialMediaData = getData('https://jsonplaceholder.typicode.com');

const getSocialMediaPosts = getSocialMediaData('/posts');
const getSocialMediaComments = getSocialMediaData('/comments');

getSocialMediaPosts(posts => {
  posts.forEach(post => console.log(post.title));  
});

/**
 * https://rentry.co/
 * https://dontpad.com/
 * https://dondpad.web.app/
 * https://www.redshelf.com/
 * https://spys.one/en/
 * https://test-ipv6.com/
 * https://10015.io/
 * https://filecr.com/us-en/
 * https://generator.email/
 * https://genpassword.net/
 * https://www.abbreviations.com/
 * https://directory.fsf.org/wiki/Main_Page
 * https://www.netlib.org/
 * https://deepfind.me/
 * https://bensarmiento.com/download-oreilly-books/ 
 * 
 */