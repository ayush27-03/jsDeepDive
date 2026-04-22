// ~ Covers Section 4 of the Scrimba JS Deep Dive

/**
 * * Let's say we're building an application where users could manage different colors that they like.
 * ? We want to be able to store colors with their respective hex codes.
 */


// const blueColor = '#00f';
// const orangeColor = '#f60';

//! This is quite tedious. Given that there are over a million possible shades. And all color variables are free floating variables in the global scope.
// ! There is no relationship between them. So is there any way to group multiple related values together.

// ? One can think of a long concetanted string made of template literals to store such values.

// const colors = `${blueColor} ${orangeColor}`;

// ! This makes us loose easy access to each of the values, how are we going to use them?

// ~ Objects

{
  key: 'value'
}
// # While keys can only be strings, their associated values can be of any data-type. Even functions.

// @ Nested Objects
{
  key: {
    key1: 'value' ;
  }
}

// ? For functions as values either of traditional function declaration or arrow functions are suitable. 
// @ With ES6 we can drop boiler plate code.
// {
//   sayHi(){
//     console.log('say hi!')
//   }
// }
//  ! says ; expected.

// ? Methods - Functions on objects - Exmaple are window.alert(), window.prompt() etc global methods. 
/**
 * # If a method is a direct property of an object, we can call that method using the following syntax: objectName.methodName.
 * @ We'll do it for our object by storing its reference in a variable first.
 */

/*
const obj = {
  sayHi() {
    console.log('hi')  
  }
}
obj.sayHi();
*/
/*
const colors = {
  yellow: '#ff0',
  blue: blueColor,
  orange: orangeColor
}
console.log(colors);
*/
// ? We can make this better in similar fashion to the method shorthand, we've object property shorthand

// const orange = '#f60';
// const blue = '#00f';

// * If the value variable name is the same as key name quotes are not required. Shorten it to just one name.
/*
const colors = {
  yellow: '#ff0',
  // blue: blue,
  blue,
  // orange: orange 
  orange
}
*/

// console.log(colors);

// ? To access all the values: Methods are just properties just like any other key that we have.

// console.log(colors.blue);

// # This is why objects are perfect for grouping together static information. Onjects are great when you want to share unchanging structured key-value data, not appropriate for more dynamic information, that's updated frequently.

// Challenge: 
// 1. Create three variables - bar, cafe, restaurant - and set their values to a bar, a cafe and a restaurant in your city
// 2. Create an object - favouritePlaces - and populate it with your variables from task 1
// 3. If you're not already using the object property shorthand, refactor your code to do so
// 4. Create a method on the object - greeting() -  that logs out a message to the console
// 5. Invoke the greeting() method and also log out your favourite restaurant to the console

const bar = 'floss';
const cafe = 'ccd';
const restaurant = 'angithi';

const favouritePlaces = {
  bar,
  cafe,
  restaurant,
  greeting(){
    console.log(`Your favourite restaurant is ${restaurant}`);
  }
}
// console.log(favouritePlaces);
// favouritePlaces.greeting();

//@ Primitive Types / Object Types
const obj1 = {};
const obj2 = {};

const rem1 = 33;
const rem2 = 33;

// * Difference object and primitive types.
// console.log(obj1 === obj2); // to give false
// console.log(rem1 === rem2); // to give true

// ? Primitive boolean false doesn't differ from any other instance created off of it.
// console.log(false === false);

// # Understanding the true meaning of passed by reference

const obj3 = {};
const anotherObj = obj3;
anotherObj.a = 1;

// console.log('obj3:', obj3);
// console.log('another obj:', anotherObj);

// # Get and Modify Object Data

// ? We are to create a function that takes our object and gets the color according to the key provided. It's going to take a key and retrieve the color value associated with that key. 
/*
const colors = {
  blue: "#00f",
  orange: "#f60",
  yellow: '#ff0'
};
*/

/*
function getColor(key){
  console.log(colors.key);
}
*/

// getColor('blue');
// ! We get answer as undefined.

/*
function getColor(key) {
  return colors.key;
}
console.log(getColor('blue'));
*/

/**
 * * For both of the above cases we get answer as undefined, why is this happening ?
 * @ So working with properties in traditional static way and dynamic way.
 * ? Most of the times for static value setting and updating the dot notation syntax is better to use.
 */

// console.log(colors.yellow);

// ? Mutating the object to have it include new property's associated value
// colors.red = '#foo'
// colors.red = '#f00'

// ! Intentionally set it wrong for update.As process of updating is quite easy
// console.log(colors);

// # We're going to use an alternate way to access and update key-value pairs and objects

/**
 * @ It was observed earlier as well that object keys are strings and as long as they're valid strings we should be able to add them as keys to an object.
 * ? Spaced keys or key's nature is that if they're spaced we got to use quotes of any type. But using dot notation with the spaced key gets us unexpected identifier.
 */
/*
const colors = {
  "yellow Color": '#ff0',
  blue: "#f00",
  orange: "#f60"
};*/

/**
 * # If we can't use dot notation to add to the object, how can we retrieve the value of spaced key without the dot notation ?
 * ? We use the alternate syntax for getting and modifying properties that we can use with objects - the square brakcet notation.
 * @ We want to use it because it gives us the capabilities of using keys dynamically.
 * * Let's take an example that the key that we want to access is based off of a variable that can change
*/
// console.log(colors);
// console.log(colors['yellow Color']);

const color = 'black';
const hexCode = '#000';

/*
const colors = {
  "yellow Color": '#ff0',
  blue: "#f00",
  orange: "#f60",
};*/

// ? Dynamic addition of key-value pair
// colors[color] = hexCode;

// @ Instead of mutating the object with the key-value pair after creation of object, we can simply add it to the object as its directly made.

const colors = {
  "yellow Color": '#ff0',
  blue: "#f00",
  orange: "#f60",
  [color]: hexCode
};

function getColor(key){
  return `Key: ${key}, Value: ${colors[key]}`
}

// console.log(colors);

// console.log(getColor('black'));

colors['pink'] = '#f1f'
// ? Adding new values to the object, update is similar

// console.log(colors);

// # Finally for the completion of this as now creation, updating object values is complete, delting is as follows, delete a property. We can use the delete operator. delete operator works with both dot notation and square bracket syntax.

// console.log(`! REMOVED YELLOW COLOR KEY FROM OBJECT`);
delete colors['yellow Color'];
// console.log(colors);

// console.log(`! REMOVED BLUE KEY FROM OBJECT`);
delete colors.blue;
// console.log(colors);

// ~ Property Access With Destructuring

/**
 * @ Back-end manages a ton of user data as in username, email, phone number, job title etc.
 * * To organize all of this basic primitive javascript data expressed as strings - objects.
 */

/*
// ! First uncomment this block of code and then subsequent code works
const user = {
  name: 'Ayush',
  username: 'am03',
  email: 'ayushmishraofficial2711@gmail.com',
  details: {
    title: 'developer'
  }
};
*/

// # Below function takes user data from the outer scope and displays it.
/*
function displayUser() {
  console.log(`username: ${user.username}, email: ${user.email}`);  
}

displayUser();
*/

/**
 * * It gets increasingly difficult and annoying to use the object reference multiple times. Especially when we're getting the data from the same place. So what's the better approach.
 * ? Instead of referencing the object every time to get a property off of it, we just reference the property. Making it more readable, as now the values are detached from the object and are functioning like variables, like the ones we've declared in a global scope.
 * # We use the feature - object destructuring - we make the properties as accessible variables.
*/

// const username, email = user;
// ! That won't work as we got to tell JS that we're trying to make variables off of property of JS object user.

// const {username, email} = user;

function displayUser() {
  // console.log(`username: ${username}, email: ${email}`);  
}

// displayUser();

/**
 * ? Let's take another example of a function that displays user bio, more info from user object
 * # The function got to be using the destructured name property off of the user object and display it
 * @ Thinking is we take user object `= user` then `{} = user` as we want to turn a property from the object into a new variable we prepend it with `const {name} = user`.
 */
/*
const { name } = user;

function displayUserBio(){
  console.log(`${name} is a user`);
}

displayUserBio();
*/

/**
 * * To get the tite value from the nested details object, to get access to it we got to use user.details.title -> quite ugly how do we destructure it to make title property of the nested object a variable?
 * ? There are 2 ways to destructure a property from a nested object. Remember that we turn the properties of an object to variables.
 */

// # Way 1 - But we are using 2 separate destructuring statements for the same object
// const { title } = user.details;
// const { name } = user;

// # Way 2 - Multi-level destructuring of a property that is in a nested object using `:`

// const {name, details:{ title }} = user;
/*
function displayUserBio(){
  // @ Easy interpolation after destructuring
  console.log(`${name} is a user and is a ${title}`);
}
displayUserBio();
*/

/**
 * # Application of object destructuring to functions.
 * ? Suppose instead of having object data at the global scope one needs to pass it as a parameter.
 * * A more reusabe function - as suppose we have multiple user bio's, as a result we are to pass the user data as an argument, so we need to pass the entire object data to display. 
 * @ There would be need to destructure since when function receives the object as parameter, it would be a full userData object.
 */

function displayUserBio({name, details:{ title }}){
  // console.log(`${name} is a user and is a ${title}`);
}

// displayUserBio(user);

//# Challenge: The recommendations object contains a set of of nice places to visit in Brighton, UK organized by what you'd like to do (eat pancakes, drink coffee etc).

// 1. Destructure the places to drink (coffee and beer) from recommendations
// 2. Destructure the places to listen to music
// 3. Write a function that takes the recommendations object as an argument and that
//      a) Logs out the music venues in recommendations when invoked 
//      b) Uses object descructuring to get the "traditional" and "jazz" keys from the argument
/*
const recommendations = {
  pancakes: 'Nowhere Man',
  riceBowls: 'Pompoko',
  beer: 'The Craft Beer Co.',
  coffee: 'Coffee Roasters',
  small_plates: 'Venetian Plates',
  music: { 
    traditional: 'Fiddler\'s Elbow', 
    jazz: 'The Paris House'
  }
}
*/
// const { beer, coffee } = recommendations;
// console.log(beer);

// const { traditional, jazz } = recommendations.music;
// console.log(jazz);

function displayData({ music: { traditional, jazz }}){
  // console.log(`Head to ${traditional} or ${jazz} to listen to great music!`)
}

// displayData(recommendations);

// ~ Merge Objects With Object Spread

/**
 * # For an application when a new user is to sign up it has certain properties and the template looks like the following.
 * * At first sign up it is generally not that a user needs to provide all of this data at once. And this is standard for most applications to make it easy, and are needed to fill only necessary fields.
 * ? After account creation the web-app can allow the users to fill in the non-required information. So if suppose a newUser signs up and gives all the values.
 */

const user = {
  name: "",
  username: "",
  phoneNumber: "",
  email: "",
  password: ""  
}

const newUser = {
  username: "am03",
  email: "xyz@gmail.com",
  password: "2711"
}

/**
 * @ The critical question that arises at the point is that how to use the newUser object data but still use the original user as the modal ?
 * * To properly fill a new object's data by merging the original object as model using the new object method called Object.assign(), following is the implementation.
 */

// console.log(Object.assign(user, newUser));
// # The above works correctly but read below to see the problem with .assign

// Object.assign(user, newUser);
// console.log(user);

// ! The original user object is getting mutated as well, means object getting passed by value, which may result in errors in the future.
// ? Now to fix this behavior of object, we use an empty object which would merge properties of both. So the new object gets the complete set of properties and user and newUser objects remain as reference but are still passed for the creation of the new object.
/*
console.log(user);
console.log(newUser);
console.log(Object.assign({}, user, newUser));
console.log(user);
console.log(newUser);
*/

/**
 * @ Now we add the verified property to each user to indicate that the user's email provided for sign up is not verified yet. 
 * * So how to add a property with default set as false to an object that's being returned from Object.assign()?
 */

// # Way-1: Declaring a small object and merging it into the object that is being returned.

const verifiedDefault = {
  verified: false  
};

// console.log(Object.assign({}, user, newUser, verifiedDefault));

// # Way-2 Adding the object inline is more cleaner without having to declare a separate variable.

// console.log(Object.assign({}, user, newUser, { verified: false }));

/**
 * @ Can't we just tell JS that we want to take all properties of one object and put it in a new one.
 * * createdUser -> to store the final user data. Now we're interested in collecting all properties from the user object and then spreading them into this new object.
*/

// const createdUser = { user, newUser, verified: false }
/**
 * ? This creates nested objects so we need to tell JS to spread in all the individual properties from an object into a new one. ES2018 got us the feature object spread operator.
 * # It merges the properties that come later with the properties of the earlier referenced objects in an immutable way helping us give functionality of Object.assign but with a reduced syntax.
 * * The order matters it is significant for both Object.assign and ... operator because if you add a value with the same key as provided before then the value that comes last is going to be used. Try to set user object with verified: true and then again merge.
 * @ So by rule when performing updates to existing properties, make sure to provide the values that are to used at the end or atleast after the existing ones.
 */ 

const createdUser = { ...user, ...newUser, verified: false }

// console.log(createdUser);
// console.log(user);

// ~ How maps can do what objects cen't ?

/**
 * ? Objects are a great way of organizing data, however they come with limitations.
 * * An object's keys has to be strings or less frequently used symbols. 
 * @ So what happens when one tries to use non-string values as object keys ? 
 * # When we try to use non-string values as object keys, implicit conversion of the keys to strings takes place. As a result we can't have unique TYPES held as keys in any object, objects lack flexibility in this.
 */

// ? Use Object.keys(objName) to see the keys of an object
const nums = {
  1: 1,
  true: true
};

// console.log(Object.keys(nums));

/**
 * * Recently with ES6 we have a new object data type called MAP they're like objects+.
 * ? They are developed to be used for storing key-value pairs but are meant to solve a lot of inherent problems of objects. Also it is important to recognise when to use maps over plain objects.
 * @ The first situation is the one just above.
 * # If the object's key is not a string or symbol JS implicitly transforms it into strings. So how do maps solve this ?
 * * Soln. Maps are special as their keys can of any primitive type and it doesn't implicitly convert them to strings and is instead preserved, arguably the main benefit of maps.
 * @ Now let's see how to add values to a map.
 * ? Like object literals we can declare values on it immediately when it's created.
 * # new Map([
 * #  ['key', 'value']
 * # ]);
*/

const map1 = new Map([
  [ 1, 1 ],
  [true, true]
]);

// console.log(map1);

// # To add another key-value pair later in the program after map's creation use the .set('key', 'value'). It mutates the original map object. To proove that types are being maintained and not coerced, read below

map1.set('key', 'value');

// console.log([...map1.keys()]);
// * We use the spread operator to get all of our keys. Meaning of it is covered in arraysSets.js

// console.log(map1);

/**
 * ? In addition to being able to accept keys as any type of primitive we can observe that map includes the same order of the keys as we added them.
 * @ So this ordered nature of maps is not present with normal objects, as normal objects are unordered. Keys-Value pairs are not ordered according to when they're inserted.
 * # Maps preserve insertion order. Now iteration is necessay sometimes for objects(maps included as it is also an object data type). So we can use the function forEach to enable us to loop over object data. A method that accepts a callback function or our own given function.
 * * As a norm when a method accepts a function generally it is provided with arrow function for simplicity. In this case the forEach method gives the data to the arrow function that we pass to it. Further it can be observed that even in iteration the order is being preserved for maps.
 */

map1.forEach((value, key) => {
  // console.log(key, value);
});

/**
 * @ Aside from primitives can we use an entire object as a key on a map ?
 * ? Soln. So we are supposed to store important related data with the following objects but don't want to attach that data to the objects themselves, example: we got a couple of secret keys associated with each user, but want to keep them separate from the user data, like user can't see them. We can't do this with objects.
 * * But we can make users as object keys and the secret keys as values for a particular user.
 * # Be aware that the following approach is the best when one just needs the value.
 */

const user1 = { name: "john" }
const user2 = { name: "mary" }

const secretKey1 = "asldjfalskdjf";
const secretKey2 = "alksdjfakjsdf";

const secretKeyMap = new Map([
  [user1, secretKey1],
  [user2, secretKey2]
]);

// console.log(Object.keys(...secretKeyMap));

// console.log(secretKeyMap);

//! The first downside of using the above appraoch is that now it becomes much harder to access any of the properties off of the keys(the user objects) if we need them.

//? But it is incredibly easy to get the values of secretKeys as one just needs to reference each user. We can do this by using the .get() method again.

const keyOfuser1 = secretKeyMap.get(user1);
// console.log(keyOfuser1);

// ! The second downside of using the above approach is that objects can be very large, which can take up a lot of memory in an application, making it slower. 

// ? So when we're done with the map we want it to be garbage collected, thrown away to clear up more spaces in memory for new values. We can use a variant of map, optimized for garbage collection. Weak map. Designed for this purpose and it only accepts objects as keys. Works exactly like maps but use it when you want to take the benefit of objects as keys.

const secretKeyMap1 = new WeakMap([
  [user2, secretKey2],
  [user1, secretKey1]
]);
  
/**
 * @ The final significant improvement that map brings to the data that needs to be stored as key-value pairs is that one can easily know how long it is. There is no length property in objects.
 * * Instead we have to use Object.keys(objName).length to calculate total properties of an object. But for maps we can use the built-in property called as size
 */

const mapUser = {
  name: "ayush",
  verified: true
}

// ? Approach-1 Putting the key-value pairs in it immediately. We use this for this case.
// ? Approach-2 is to use the .set() method to put the key value pairs to the map dynamically.

const userMap = new Map([
  ['name', 'ayush'],
  ['verified', true]
]);

// console.log(userMap.size);

// Challenge: 
// 1. Take the object (contains a favourite place in Brighton, UK), and turn it into a Map
// 2. Add a boolean property 'visited', to indicate places that you've been to it
// 3. Add an integer property 'averageBill' with how much you spend there on average
// 4. Fetch one of the properties using the get() method

const favouritePlace = {
  music: "jazz",
  name: "Paris House"
};

const favouritePlaceMap = new Map([
  ['music', 'jazz'],
  ['name', 'Paris House']
]);

favouritePlaceMap.set(['visited', false]);

favouritePlaceMap.set(['averageBill', 44]);

// console.log(favouritePlaceMap.get('music'));

// ~ Improve Methods With Arrow Functions

/**
 * @ Continuing from the development of the social media app example.
 * ? For the app to function properly it is a requirement that the getBio function be able to get the username property and the title property from the userData project, considering the fact that it itself is a property of the object as well.
 * * Here very important concept of JS comes into play the this keyword. The following provides us an indepth understanding of how it should be used and in what context.
 * # `this` keyword is a feature of javascript functions and NOT anything else, it allows us to get access to an object's data. It's value is determined dynamically, and it's based on how the function is called. To understand it better read the next big comment.
 * @ `this` keyword gives us convenience of using it as we don't have to look at the variable name that the object's been assigned to.
 * ? If we had to use the object's name as reference then everytime it changes we would have to change inside as well. Having the ability to reference an object's properties without using object's reference's variable name is the primary use of `this` keyword.
 * * It was provided to the language for methods on objects to be able to use properties off of the objects that they were placed on.
 */

const userData = { 
  username: "ayush",
  title: "JavaScript Programmer",
  /**
   * @ getBio: function(){ console.log(`${this.username}`); }
   * ? The getBio() function as you already know from object's concepts is actually made up with the function declaration, and only functions declared with a function keyword have a dynamic `this`.
   * * Meaning the value of `this` is determined by how that function's called - understand this fact to better understand the following concept.
   */
  getBio() {
    console.log(`User ${this.username} is a ${this.title}`);
    // console.log(`User ${userData.username} is a ${userData.title}`);
    // ? Both work the same.
  }
};

// userData.getBio();

/**
 * @ Let's say when building the application when one user is looking at another user's profile for a while, we can ask them if they want to friend that particular user. So now we're to set this feature out, as we ask the user for befriending other user in 2 secs.
 * * Looking at the previous use-case of `this` keyword it would seem obvious that this time as well when we use it in the askToFriend() function for logging we would certainly be able to get the userData1 object's username property. Further on this in the next big comment.
 */

const userData1 = { 
  username: "ayush",
  title: "JavaScript Programmer",
  getBio() {
    console.log(`User ${this.username} is a ${this.title}`);
  },

  askToFriend() {
    // ? setTimeout is a higher order function. Pause for 2 seconds then call the function.
    setTimeout(function(){
      console.log(`Would you like to friend ${this.username}?`);
      // ! Logs `Would you like to friend undefined?` `this` is losing its binding as it no longer refernces the userData1 object itself. More on this below.
    }, 2000);
  } 
}
// userData1.askToFriend();

/**
 * # `this` keyword when applied with a method has the context of the object's properties and retains itself to work as a dynamic reference to the object's variable name, but when we use it within a callback function it no longer works like it would for traditional functions. Traditional functions like the getBio() and askToFriend() methods have a dynamic `this` and it's value is determined by how they're called. We need to be able to access the `this` context of the askToFriend() method as it has the correct binding.
 * * So figure out how to get the context of `this` of the traditional function set as a property of the object in order to provide it to a callback function that is being passed to a function that is declared inside another property function of the same object ? What is the conventional approach based on variable scoping rules ?
*/
const userData2 = { 
  username: "ayush",
  title: "developer",

  getBio() {
    console.log(`User ${this.username} is a ${this.title}`);
  },

  askToFriend() {
    /**
     * ? Tradtional approach is to grab the value of `this` from the outer scope.
     * @ Reason for doing it this way is because we know that any function can access any variable in any parent scope.
    */
    /*
    let thisRef = this;
    setTimeout(function(){
      console.log(`Would you like to friend ${thisRef.username} ?`);
    }, 0);
    */
    /**
     * ! This approach of setting the `this` of the method to a variable is a workaround not a solution.
     * * How to fix the problem properly ? Arrow functions provide a better and clear solution. And reason for that is because arrow functions don't have their own `this` value, instead `this` is grabbed from exactly where we need - the scope above where the arrow function was declared.
     * ? So as compared to having a dynamic `this` that can change based on how the function is defined which also applies to function declarations as learned earlier. Arrow functions have a lexical `this` that means it's value is determined lexically or by the surrounding scope.
     * # Swap the traditionally declared callback passed to setTimeout() function with a fat-arrow function.
     */
    setTimeout(() => {
      console.log(`Would you like to friend ${this.username} ?`)
    },2000);
  } 
}

// userData2.askToFriend();

/**
 * @ Now that doesn't mean you always use arrow functions because sometimes we do need to set the `this`context, for clarity try making getBio() method property of the object an arrow function, you can observe it returns undefined. As we know that if a property can't be found on a given object then when we try to log it using object's reference name we get undefined. 
 */

const userData3 = {
  username: 'ayush',
  title: 'developer',
  getBio: () => {
    console.log(`User ${this.username} is a ${this.title}`);
    // ! The reason for undefined is that we're getting the properties not off of the userData3 object but off of whatever `this` is set to in the scope above.
  },
  askToFriend() {
    setTimeout(() => {
      console.log(`Would you like to friend ${this.username}?`);   
    }, 2000);  
  }
}

// console.log(this);
// ! At the global scope `this` is set to the {} object

// userData3.getBio();