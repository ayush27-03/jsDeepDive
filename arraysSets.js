// ~ Covers Section 5 of the Scrimba JS Deep Dive

/**
 * * An even more flexible data type than objects, avriant of objects called as arrays.
 * # So we are to learn all of the ways that we can manipulate the collection of data with an array.
 */

// ~ Build Flexible Collections with Arrays

/**
 * @ There are times when there is a requirement of more flexibility than what objects provide.
 * ? Let's say we are to develop a todo application and we are to manage all our todo data on a single object called 'todos'
 */

const todos = {};

const todo1 = {
  text: "watch scrimba js deep dive",
  complete: false
};

// * We can simply add the newly developed todo to the todos object. Remember from earlier lessons we use square bracket notation and use objName[key] = value syntax.
todos[1] = todo1;

// console.log(todos);

const todo2 = {
  text: "do dishes",
  complete: false
};

todos[2] = todo2;
// console.log("Object: ", todos);


/**
 * @ How do we remove the last key-value pair that's added to an object ?
 * # Now if we know the key of the last added pair then we can easily do the removal but if we don't know the key then we don't have a way of removing the last key-value pair from an object. This is a limitation of objects.
 * * This is because objects don't preserve the order in which their properties are added, we can keep track using keys but if one forgets them or someone changes the key then we can't update/remove the last key-value pair without knowing the key.
 * ? In order to work with collections where order of data in the collection is of keen use, we use arrays. Just like object literals(objects declared with curly braces), we can create arrays with initial values. Arrays are special type of objects. Arrays remember the order that the items were added to them.
 */

const todosArr = [];

// todosArr[1] = todo2;
// todosArr[0] = todo1;

// console.log("Array: ", todosArr);

//@ For adding to a new array
todosArr.push(todo1, todo2);

// * Using pop to remove the last key-value pair
// const index = [todosArr.length - 1];
// todosArr[index];

todosArr.pop();

// console.log(todosArr);

/**
 * ? We use arrays a special variant of the objects over normal objects due to their ability to preserve order, along with lots of array methods that allows one to easily manage collections of data.
 * @ While using the push method of an array, remember arrayName.push(item1, item2, item3, ...) or separate lines of arrayName.push(item), also to see the last item easily log arrName[arrName.length - 1].
 */

// Challenge: 
// 1. Create an array - favouriteSongs[] -  and add your 3 favourite songs using push()
// 2. Log out the last song in the array, and make it so that your solution will log out the last one regardless of how many items there are in the array
// 3. Invoke the pop method on your created array. What values do you have left in the array? 

const favouriteSongs = [];

favouriteSongs.push(
  'nothing else matters', 
  '2 minutes to midnight', 
  'khomaniac'
);

// console.log(favouriteSongs);

// console.log(favouriteSongs[favouriteSongs.length - 1]);

// console.log(favouriteSongs.pop());

// ~ Check Element Existence In Arrays

/**
 * # How to find that certain elements exist in an array without knowing their position ?
 * @ Let's say we're building an application that keeps a track of daily temperatures.
 * * The traditional approach is to get the index of the element using the indexOf() method, but we only want to know whether an element exists in the array or not. 
 */

const temps = [69, 82, 73, 64];

// console.log(temps.indexOf(64));

// ? We know that we can get a boolean when we use a comparison expression so how can it be done for the expression mentioned above ?

// console.log(temps.indexOf(64) > -1);
// ! Not very reliable

// console.log(temps.includes(82));
// # Reliable and Logical

// @ But to better understand the core difference between includes and indexOf see below

// console.log([1, 2, NaN].indexOf(NaN)); // -1
// console.log([1, 2, NaN].includes(NaN)); //true

/**
 * * Reason of the above result is that the indexOf() method compares the given argument to the other elements of the array using the IsStrictlyEqual algorithm, which by virtue is an abstract operation for aiding the semantics of the language.
 * ? It takes arguments and returns a boolean, as well as provides semantics for the === operator. IsStrictEqual checks whether argument NaN and array NaN are of same type or not with the help of abstract operation SameType, we get true, now both NaN are of type number.
 * # This is followed by IsStrictlyEqual algorithm checking the Number::equal operation that returns false for NaN. Further this value returned from the isStrictlyEqual is used within the indexOf method's steps to compare the NaN values, since we get false we return -1. 
 * @ Read This: indexOf uses IsStrictlyEqual (===). Since NaN !== NaN by spec, it always returns -1 for NaN. Use includes instead — it uses SameValueZero algorithm which treats NaN as equal to itself."
 */

/**
 * * What happens if the array contains more complex data types like an object then how do we check whether an element exists or not ? 
 * ? Suppose we have isRecordTemp to know whether that temp that day was record breaking temperature. 
 * # Understand that includes() works on arrays whose elements are of primitive data types, to check an array of objects and find out whether one or more element exists or meets a given condition, we can use the some() method
 * @ The some() method of Array accepts a callback(testing) function returns true if it finds an element in the array that satisfies the provided testing function. Otherwise, it returns false.
 */

const temps1 = [
  {degrees: 69, isRecordTemp: false }, 
  {degrees: 82, isRecordTemp: false }, 
  {degrees: 73, isRecordTemp: false }, 
  {degrees: 64, isRecordTemp: false }
];

// console.log(temps1.includes(73));
// ! returns false as it doesn't work. 

const result = temps1.some(temp => temp.isRecordTemp === true);
// console.log(result);

/**
 * * some method calls callback once for each element present in the array, in ascending order, until it finds one where callback returns true. If such an element is found, some() immediately returns true. Otherwise, some returns false. callback is called only for elements of the array which actuallyexist; it is not called for missing elements of the array.
 * ? As we know arrow functions got implicit return so using them is quite convinient. We can even make the above expression more shorter by observing that when we already have a boolean value available then there in no need to compare.
*/
// const result1 = temps1.some(temp => temp.isRecordTemp);
// console.log(result1);

/**
 * @ Another method that checks whether the given condition is satisfied or not for all values present in the array. It is the every method.
 * * every calls callback once for each element present in the array, in ascending order, until it finds one where callback returns false. If such an element is found,every immediately returns false. Otherwise, every returns true, callbackis called only for elements of the array which actually exist; it is not called for missing elements of the array.
 */

const result2 = temps1.every(temp => !temp.isRecordTemp);
// console.log(result2);

// Challenge:
// Here's a list of 5 most popular songs on Spotify.
// 1) Check if any song has won a Grammy
// 2) Check if all the songs were streamed for at least 1.5 billion times
// Note: the timesStreamed value is already in billion

const songs = [
  {song: "Shape of You", timesStreamed: 2.384, wonGrammy: true},
  {song: "One Dance", timesStreamed: 1.791, wonGrammy: false},
  {song: "Rockstar", timesStreamed: 1.781	, wonGrammy: false},
  {song: "Closer", timesStreamed: 1.688, wonGrammy: false},
  {song: "Thinking Out Loud", timesStreamed: 1.461, wonGrammy: true}
]

const anySongGrammyResult = songs.some(song => song.wonGrammy);
// ! better name - hasWonGrammy

const allSongsStreamResult = songs.every(song => song.timesStreamed > 1.5);
// ! bettern name - allMegaHits

// console.log(anySongGrammyResult);

// console.log(allSongsStreamResult);

// ~ Performing actions on all elements

const temps2 = [
  {degrees: 69, isRecordTemp: false }, 
  {degrees: 82, isRecordTemp: false }, 
  {degrees: 73, isRecordTemp: false }, 
  {degrees: 64, isRecordTemp: false }
];

/**
 * @ How can we directly find and update any array element without doing it manually, any instance method that can do that for us ?
 * # We can use the map method for it as it returns a new array containing the results of invoking a function on every element in the calling array.
 * * map calls callback once for each element in the array, in ascending order, and constructs a new Array from the results. callback is called only for elements of the array which actually exist; it is not called for missing elements of the array. If a thisArg parameter is provided, it will be used as the this value for each invocation of callback. If it is not provided, undefined is used instead.callback is called with three arguments: the value of the element, the index of the element, and the object being traversed.
 * ? Similar to every method the map does not directly mutate the array object on which it is called but the object maybe mutated by the callback.
 * ! Returns a new array invoked with the calls to the callback and mutated by its operations, complete transformation of the original array.
 */

const newTemps = temps2.map(temp => {
  temp.isRecordTemp = true
  // @ We return the updated temperature for each element of the array. But this callback is mutating the original array.
  return temp
});

// console.log(newTemps);

/**
 * # Besides modification of exisitng array elements we can also add entirely new ones. So now the question is How can you add a property that tells the user that everyday was a record high by appending the property isHigh to all elements of the array.
 */
const temps3 = [
  {degrees: 69, isRecordTemp: false }, 
  {degrees: 82, isRecordTemp: false }, 
  {degrees: 73, isRecordTemp: false }, 
  {degrees: 64, isRecordTemp: false }
];

const newTemps1 = temps3.map((temp) => {
  // ? Here we are adding a new property with map to each array element. 
  temp['isHigh'] = true // or even temp.isHigh = true would work
  return temp
});

// console.log(newTemps1);

/**
 * * What if one wants to set a property conditionally ? What is one wants to update an element conditionally with map ? For example we want to set isHigh to true only for some elements. So we set the temp to be record high for the week only if it is over 70 degrees.
 * # Map is an extremely powerful method when combined with ternary operations for conditional embedding and flow control. We can use it to easily manipulate the array data in a concise and immutable way.
 */
const temps4 = [
  {degrees: 69, isRecordTemp: false }, 
  {degrees: 82, isRecordTemp: false }, 
  {degrees: 73, isRecordTemp: false }, 
  {degrees: 64, isRecordTemp: false }
];
 
const newTemps2 = temps4.map(temp => temp.degrees > 70 ? {...temp, isHigh: true} : temp);
// temp.degrees > 70 ? temp.isHigh = true : temp.isHigh = false

//? Or we can use the spread operator to create a new object by first spreading the previous properties and then merge onto it the latest proeprty, otherwise we don't do anything and just return the temperature.

// console.log(newTemps2);

/**
 * @ Another array method that allows us to perform operations to every element of an array is the forEach method.
 * * forEach calls callback once for each element present in the array, in ascending order. callback is called only for elements of the array which actually exist; it is not called for missing elements of the array.
 * ? Calls a function for each element in the calling array. It doesn't create new arrays, it returns undefined. It takes a callback function as its parameter to execute for each element in the array. 
 * ! Its return value is discarded.
 */

newTemps2.forEach(temp => {
  if(temp.isHigh){
    // console.log(`Temperature ${temp.degrees} was a record high last week`);
  }
});

/**
 * # Advantage of using methods like map is that they return new arrays and we can use them to chain them instead of creating an intermediate array we can directly chain the newly generated array. So immediately after mapping over the temperatures we can immediately pass the created array to the forEach method. Power of method chaining. But it makes code harder to read, in some cases do create intermediate variables.
 */

const temps5 = [
  {degrees: 69, isRecordTemp: false }, 
  {degrees: 82, isRecordTemp: false }, 
  {degrees: 73, isRecordTemp: false }, 
  {degrees: 64, isRecordTemp: false }
];
 
temps5.map(temp => temp.degrees > 70 ? {...temp, isHigh: true} : temp).forEach(temp => {
  if(temp.isHigh){
    // console.log(`Temperature ${temp.degrees} was a record high last week`);
  }
});

// ~ Get Subsets Of Arrays

/**
 * @ Map returns us the array but of the same length what if we want a slice or subset of data or a slice of an array without essentially mutating/transforming the array that map was doing, just getting the slice of the array ?
 * *  filter calls callback once for each element in the array, in ascending order, and constructs a new array of all the values for which callback returns true. Callback is called only elements of the array which actually exist; it is not called for missing elements of the array. Filter does not directly mutate the object on which it is called, but the object may be mutated by the calls to callback. 
 * ? We can use the filter method, best use case of it is for searching in arrays for certain subsets of data, below example of developing a restaurant finder application helps in better understanding.
 * # The filter() method of Array instances creates a shallow copy of a portion of a given array, filtered down to just the elements from the given array that pass the test implemented by the provided function. It takes a callback function as its parameter, 
 * ! It returns a shallow copy of the given array containing just the elements that pass the test. If no elements pass the test, an empty array is returned.
 * @ Generally the reason to pass callback functions is because we get the ability to supply any condition or perform operations like CRUD.
 * ? filter pre-creates an empty result array A via ArraySpeciesCreate(O, 0). It then iterates every element, passes it through your callback, and coerces the return to Boolean via ToBoolean. Only when true does it write the element into A. If no element satisfies the callback, A is never written to — it stays empty and gets returned as-is. 
 * * So filter works by checking if the return value of the condition true if it is true then it is added to the filtered array if it is false then it is not included.
 */

const restaurants = [
  { name: 'Cap City Diner', milesAway: 2.2 },
  { name: 'Chop Shop', milesAway: 4.1 },
  { name: 'Northstar Cafe', milesAway: 0.9 },
  { name: 'City Tavern', milesAway: 0.5 },
  { name: 'Shake Shack', milesAway: 5.3 }
]

const filteredRestaurants = restaurants.filter(restaurant => restaurant.name.startsWith('z'));

// console.log(filteredRestaurants);

// console.log(restaurants);

/**
 * # Advanced filtering with multiple conditions. So how can we filter the restaurants that are less than 3 miles away and start with a specific letter ? -- Two condition based filtering.
 * @ The following ensures that we stay consistent with the capability of arrow function's implicit return, we used short-circuiting to chain the conditions.
 */

const advFilterResults = restaurants.filter(restaurant => 
  restaurant.milesAway < 3 && restaurant.name.startsWith('C')
);

// console.log(advFilterResults);

/**
 * ? So filter is a great method for searching and returning subsets of arrays, but what if we just want one element, example we're looking for a single restaurant in particular that has say "north" somewhere in its name and is less than 2 miles away ?
 * @ For such a case we can use the find method. Works just like filter but finds the element which one is looking for otherwise returns undefined.
 * # The find() method of Array instances returns the first element in the provided array that satisfies the provided testing function. If no values satisfy the testing function, undefined is returned.
 * * So if one is looking for the best way for the selection of an array and also to search arrays based on multiple conditions using the filter() method.
 */ 

const findResults = restaurants.find(restaurant => 
  restaurant.name.toLowerCase().includes('north') && restaurant.milesAway > 2
);

// console.log(findResults);

// ~ Transform arrays with .reduce()

/**
 * @ It is pretty common as JS developers to take a set of data in the form of an array and transform it into something else. Reduce() method helps us to get any type of value that we need. Example: Restaurant App
 * ? So how can we get the total combined price for all of the menu items from the array ? Up till this point none of the array methods specifically give us such functionality.
 * # The reduce() method of Array instances executes a user-supplied "reducer" callback function on each element of the array, in order, passing in the return value from the calculation on the preceding element. The final result of running the reducer across all elements of the array is a single value. The first time that the callback is run there is no "return value of the previous calculation". If supplied, an initial value may be used in its place. Otherwise the array element at index 0 is used as the initial value and iteration starts from the next element (index 1 instead of index 0).
 * * In short apart from the normal callback function with implicit return we are required to provide the reduce method with another argument that is the initialValue of the operation that we want to perform. Basically the callback function's return value becomes the value of the accumulator parameter on the next invocation of the callback and for the last invocation the return value becomes the return of reduce(). 
 * ? Since for adding up prices we finally expect a number as result so initialValue would be 0 to eventually add up all the values and then finally when the last invocation returns the reduce can return the final value. Also unlike other array methods where we just got the array element itself, with reduce we parametrize the accumulator and always return that. 
 * @ Reduce is the most powerful method amongst all array object methods as it can be virtually used to transform an array into virtually any data type. The next concept does exactly that.
 */

const menuItems = [
  { item: "Blue Cheese Salad", price: 8 },
  { item: "Spicy Chicken Rigatoni", price: 18 },
  { item: "Ponzu Glazed Salmon", price: 23 },
  { item: "Philly Cheese Steak", price: 13 },
  { item: "Baked Italian Chicken Sub", price: 12 },
  { item: "Pan Seared Ribeye", price: 31 }
];

const priceTotal = menuItems.reduce((accumulator, menuItem) => {
  // console.log(`accumulator: ${accumulator}, menuItem price: ${menuItem.price}`);
  // ? Above for better understanding of the concept of using the accumulator. 
  return accumulator + menuItem.price;
}, 0, );

// console.log(priceTotal);

// Challenge: 
// Use reduce() to sum the weights of all the cars
// Stretch goal: 
// Use reduce to sum the weights of only the electric cars 

const cars = [
  { name: "Toyota", isElectric: false, weight: 1320 },
  { name: "Ford", isElectric: false, weight: 1400 },
  { name: "Volkswagen", isElectric: false, weight: 1370 },
  { name: "Honda", isElectric: false, weight: 1375 },
  { name: "Tesla", isElectric: true, weight: 1750 },
  { name: "BMW", isElectric: true, weight: 1350 },  
];

const wtSum = cars.reduce((ax, car) => {
  return ax + car.weight;
}, 0);

const wtSumElecCars = cars.filter(car => car.isElectric).reduce((ax, car) => {
  return ax + car.weight;
}, 0);

// ! OR

const totalWeight = cars.reduce((accumulator, car) => {
  if (car.isElectric) {
    return accumulator + car.weight;
  } else {
    // ? keeping the weight value flat by not adding up any accumulator value. 
    return accumulator;
  }
}, 0)

// console.log(wtSum);
// console.log(wtSumElecCars);

// ~ Understand the power of .reduce()

/**
 * @ There are number of common reduce operations that would be needed, following is a simple demonstration of them using a simple array of numbers. 
 * # reduce can build anything — number, string, object, array. Your initial value defines the shape of the result. Your callback builds it iteration by iteration. Always return ax. You can virtually build any array method using reduce() method.
 * * First operation is to multiply each element of the array by 2 and return an array with those doubled values.
 * ? Second operation is to get all items from the original array that are greater than 3 put them in their own array.
 * @ Third operation is to check whether an element of the array exists if true then return that element.
 * # Fourth operation is to check whether one array element does not exist or not.
 */

const numbers = [1, 2, 3, 4, 5, 6];

// ! Operation-1
const doubleNumbers = numbers.reduce((ax, number) => {
  /**
   * ? Remember that initial value is determined by the data-type that you want the result to be.
   * @ This manner of transforming became so common that it's been added to all arrays as standard method - map
   * * We infact mapped the numbers array into a new set of data, we can use map to write the exact same thing. It is the exact same operation as map. Map function is like a shorthand of the reduce operation.
   */
  // console.log(`accumulator: ${ax}, value ${number}`);
  ax.push(number * 2)
  return ax;
}, []);

const mapArr = numbers.map(number => number*2);
// console.log(mapArr);
// console.log(doubleNumbers);
// console.log(numbers);

// ! Operation-2
/**
 * # From observation it is clear that this operation aims to get a subset of an array which from the earlier methods is a direct operation performed by the filter array method.
// if(number > 3){
//   ax.push(number);
// }
 */
const conditionalArray = numbers.reduce((ax, number) => number > 3 ? ax.concat(number) : ax, []);
// console.log(conditionalArray);

const filterArr = numbers.filter(number => number > 3);
// console.log(filterArr);

// console.log(numbers);

function myFilter(arr, callback){
  return arr.reduce((ax, element) => callback(element) ? ax.concat(element) : ax, []);
}

// console.log(myFilter([1, 2, 44, 67, 99], number => number % 11 === 0));


// ! Operation-3

// const reduceSomeArr = numbers.reduce((ax, number) => Boolean(number) || ax, false);
// ! The above is wrong as there is no point of accumulator in this.

function mySome(arr, callback) {
  return arr.reduce((ax, element) => callback(element) ? true : ax, false);
}

// console.log(mySome(numbers, number => number));

// console.log(numbers.some(number => number));

// ! Operation-4

function myEvery(arr, callback){
  return arr.reduce((ax, element) => callback(element) ? ax : false, true);
}

// console.log(myEvery(numbers, number => number));

// console.log(numbers.every(number => number));

// console.log(myEvery([1, 2, 0, 4, 5], number => number));

// console.log([1, 2, 0, 4, 5].every(number => number));

// ~ Avoid Array Mutations With Spread Operator

/**
 * ? Devise a feature for the restaurant application to keep track of new menu ideas. Some are already present but put them into the general list of the menu ideas. Fundamentally one can observe that an array
 * * We do know that arrays are sub-types of the object type. They are also a reference type just like objects. Now as an object arrays are reference types, so when we passed lunchMenuIdeas to allMenuIdeas we passed the reference to the array and not the copy of the array.
 * # To fix this issue either use a different array method other than push that produces a new array, or when performing an update to an array such as adding an item to the end, perfom the update immutably(means make a copy of the array first before chainging).
 */

const lunchMenuIdeas = ['Harvest Salad', 'Southern Fried Chicken'];

// const allMenuIdeas = lunchMenuIdeas;


// allMenuIdeas.push('club sandwich');

// console.log(allMenuIdeas);

// console.log(lunchMenuIdeas);

// ! Issue is lunchMenuIdeas is getting mutated due to push method.

// @ Approach-1 Clearing the issue with a non-mutating array method.

const allMenuIdeas = lunchMenuIdeas.concat('Club Sandwich');

// console.log(lunchMenuIdeas);
// console.log(allMenuIdeas);

// @ Approach-2 Using the array spread operator to clone the previous array that we came to use elsewhere.
/**
 * ? The array spread opeerator not only spreads all the items into the new array it also clones them in the process, it copies them over. So when we own the array ourselves we can use whatever array methods we like confidently as now we're not going to mutate the original array. Now we can use push since now we have our own array to mutate. Such a use-case is important like in a checkout process , the correct price is always going to be expected, important to ensure that data is being updated correctly.
 */

const allMenuIdeas1 = [...lunchMenuIdeas];

allMenuIdeas.push('Club Sandwich');

// console.log(lunchMenuIdeas);

// console.log(allMenuIdeas);

// ~ Mold Arrays With The Spread Operator

/**
 * * Suppose we want to add in breakfastMenuIdeas and dinnerMenuIdeas in a certain order, like breakfast at the start of array
 * * So we haven't yet covered adding items to the beginning of an array but we can use the method unshift to do exactly that.
 * * The unshift() method of Array instances adds the specified elements to the beginning of an array and returns the new length of the array. But it's behaviour is similar to push() method as it mutates the original array.
 * # There is a much more intuitive way to do operations(add, order) on arrays without mutations that is identical to what we applied for objects - the array spread operator, it simply converts an array to a list of elements, it spreads out the array but we have to remember to spread out the list of elements to a new array and not leaving at ...arrNameToSpread ;  
 * ? And from our previous example we already know that what ... also does is that it creates a shallow clone of the array whose elements are spread in. 
 */

const breakfastMenuIdeas = ["Buckwheat Pancakes"];
const dinnerMenuIdeas = ["Glazed Salmon", "Meatloaf", "American Cheeseburger"];

const allMenuIdeas2 = ["Harvest Salad", "Southern Fried Chicken"];

const otherMenuIdeas = [...allMenuIdeas2];

/**
 * @ Now we can spread in multiple arrays into a new array. The order of spreaded elements exactly follows the order of ...arr
 * # It is clearly observable that using the spread operator allows us to do the required operations of adding and ordering using multiple arrays with order preservation, essentially this helps us to not memorize in positional methods(unshift, pop, push etc.) as to use the spread operator for those tasks.
 * ? Completing the original task of putting in breakfastMenuIdeas and dinnerMenuIdeas into allMenuIdeas in a certain order.
 * * Benefit of using spread operator especially at creating new arrays, merging arrays with data is that the uncertainity of understanding whether xyz method of array is to return a new array or not gets dissolved completely. The intention clarifies to purely returning an array which could have been cloudy for other developers when they read method based codes.  
 */

const otherMenuIdeas1 = [...breakfastMenuIdeas, ...allMenuIdeas2];

const allMenuIdeas3 = [
  ...breakfastMenuIdeas,
  "Harvest Salad", 
  "Southern Fried Chicken",
  ...dinnerMenuIdeas,
]

// console.log(otherMenuIdeas1);

// console.log(allMenuIdeas3);

/**
 * ? So now what about some more advanced operations like updating an array element or deleting it, does spread do that ?
 * # The array spread operator allows us to spread out the array to new array, we can't use it to remove items. But as we're spreading the arrays, we can use methods on the array that we're spreading in to enable us to edit our array content.
 * @ Suppose when it comes to getting a part of an array a sub-array we can use the slice() method. Which is an immutable or non-mutating method and it returns a brand new array. 
 */

// console.log(allMenuIdeas3.slice(1,3));

/**
 * * Now suppose if we want to change the element "Harvest Salad" to "Garden Salad" and remove "Meatloaf" from dinnerMenuIdeas, how to perform both of those updates ?
 * @ For the first problem we assume that we don't know the index of the element to update. We use the variant of find method, findIndex().
 * # The spread operator exactly allows developers to know what has taken place plus it creates immutable new arrays that can be even chained on with any useful array method to it.
*/

const allMenuIdeas4 = [
  ...breakfastMenuIdeas,
  "Harvest Salad", 
  "Southern Fried Chicken",
  ...dinnerMenuIdeas,
]

// ? Updating from "Harvest Salad" to "Garden Salad"
const saladIdx = allMenuIdeas4.findIndex(idea => idea === 'Harvest Salad');

// console.log(saladIdx);

const finalMenuIdeas = [
  ...allMenuIdeas4.slice(0,saladIdx),
  "Garden Salad",
  ...allMenuIdeas4.slice(saladIdx + 1),
]

// console.log(finalMenuIdeas);

// ? Removing element "Meatlof" from the dinnerMenuIdeas of the allMenuIdeas4

// const meatLoafIdx = allMenuIdeas4.findIndex(idea => idea === dinnerMenuIdeas.find(dinIdea => dinIdea === 'Meatloaf'));
// ! Spread unpacks — it flattens one level of an iterable into individual elements at the call site. After spreading, the original reference is gone from the new array.

const meatLoafIdx = allMenuIdeas4.findIndex(idea => idea === 'Meatloaf');

const finalMenuIdeas1 = [
  ...allMenuIdeas4.slice(0, meatLoafIdx),
  ...allMenuIdeas4.slice(meatLoafIdx + 1)
]

// console.log(finalMenuIdeas1);

// ~ More flexible arrays with destructuring

/**
 * * The dishes are finalised now they're listed in the order that the restaurant prefers them, first place through third place. But now we want to take these values out of our array and put them into variables, namely the variables first, second, and third.
 */

const finalMenuItems = [
  "American Cheeseburger",
  "Southern Fried Chicken",
  "Glazed Salmon"
];

// let first = finalMenuItems[0];
// let second = finalMenuItems[1];
// let third = finalMenuItems[2];

// console.log(first, second, third);

/**
 * ? Since we have to reference the array name everytime we want to get a value from it. What was a better way to get an array's elements immediately and put them into variables ?  We can destructure the array to solve this. Remember that array destructuring does not mutate the original array.
*/

// const [first, second] = finalMenuItems;
// ! We don't need to destructure every single value we can get only the values that we require

// console.log(first, second, third);

/**
 * @ As mentioned above if we don't require certain values then we can easily not assign them a variable therby not accessing them.
 * # We can log only the values that we intend to log. Also to see more easily the name of the variable that we're logging as well as its respective value, one can us the object shorthand syntax when the object property and the value have the same name. This can be done by wrapping each logged value in curly braces. That makes the variable a key-value pair on an object literal.
 * * This way of working helps us easily see the variables and the values, so if one wants to make sure whether a variable is being updated or not, this is quite important way to check.
 */

// console.log({ first }, { second })

/**
 * @ A great lesser known convinience about array destructuring is that we can use it to swap the values between two variables.
 * ? So if we want to swap the variable's values without changing the names of the variables, we do destructuring again. We can simply put the 2 variabls that we're looking to swap into a brand new array literal. Understand that a destructuring statement doesn't require a variable declaration on the same line. Essentially the variable swapping trick works only if we enable reassignment, basically using let. 
 * 
*/
let [first, second] = finalMenuItems;
// console.log("Before: ", { first }, { second });

[second, first] = [first, second];

// console.log("After: ",{ first }, { second })

/**
 * @ Let's say we've established our winning item as the American Cheeseburger. But we want to keep the 2nd and 3rd items as well into their own array, so if we care about only getting one of the values of an array.
 * * First we destructure the one value that is required. Simultaneously if we want JS to put the remaining items in another array on their own then we can use a new operator called the rest operator. As its name implies it takes care of putting the rest of the values in an array. Syntax of rest operator is exactly the same as spread operator. To use it to get the rest we use ...losers.
 * # With destructuring we don't necessarily have to get individual elements, we can also get rest of them to be in new arrays. Use array destructuring to snag the values that you need and put them in more easily reusable variables.
 */

// const [winner, ...losers] = finalMenuItems;

// console.log({ winner, losers });

/**
// Array destructuring syntax
const arr = ['item1', 'item2']
const [firstItem, secondItem] = arr

// Array spread operator
const newArray = [...oldArray1, someVariable];
 */

// Challenge: 
// In our restaurant, the chef has some favourite dishes in two different categories.
// The chef loves all dishes that start with "S", while the rest are regular dishes
// Use array destructoring to create arrays of the chefs favourite dishes of meat and
// fish, and to create arrays of the regular meat and fish dishes

const fishDishes = ['Salmon Rillettes', 'Grilled Tuna Provencal', 'Fish and Chips']
const meatDishes = ['Lasagna', 'Spaghetti', 'Satay Chicken Skewers']

// Modify these four variables first

let [chefsFishDishes, ...regularFishDishes] = fishDishes
let [regularMeatDishes, ...chefsMeatDishes] = meatDishes;

// console.log({chefsFishDishes, regularFishDishes});
// console.log({regularMeatDishes, chefsMeatDishes});

// Finally, use the spread operator to create these two arrays as well

let chefsDishes = [chefsFishDishes, ...chefsMeatDishes];
let regularDishes = [...regularFishDishes, regularMeatDishes];

// console.log({chefsDishes, regularDishes});

/**

**Array Destructuring & Spread — CRUD Mental Model**

* # Core idea: Destructuring unpacks values from an array into variables by position. Spread unpacks an entire iterable into individual elements at the call site. After spreading, the original reference is gone — only flat values remain.

**READ — Extract by position
* ? const [first, second, ...rest] = arr;
* ? // first = arr[0], second = arr[1], rest = remaining as array
* ? 
* ? Use when positions are known and stable. Use `find`/`filter` when positions are dynamic.


**CREATE — Build new arrays**
* ? const newArr = [first, ...rest];           // merge variable + array
* ? const combined = [...arr1, ...arr2];       // merge two arrays
* ? const inserted = [...arr.slice(0, idx), newValue, ...arr.slice(idx)]; // insert at position


**UPDATE — Replace by position**
* ? const updated = [
* ?   ...arr.slice(0, idx),
* ?   newValue,
* ?   ...arr.slice(idx + 1)
* ? ];
* ? Original array untouched — this is immutable update
* ? 
* ? Find `idx` with `findIndex` when position is unknown.


**DELETE — Remove by position**
* ? const deleted = [
* ?   ...arr.slice(0, idx),
* ?   ...arr.slice(idx + 1)
* ? ];
* ? Gap at idx is closed — element is excluded from new array

**Array Element Removal — Mental Model**

* @ Three tools, three contexts. 
* $ Use `filter` when removing by condition or value — it's the most readable, position-independent, and handles duplicates automatically. 
* $ Use `slice` when you have an index and need precise positional control — pair it with `findIndex` when the index isn't already known. 
* $ Use destructuring only when the position is fixed and known upfront, like always removing the first or last element — beyond that it breaks down because destructuring is position-based by nature, not condition-based.

* # In practice, `filter` covers 80% of real removal cases. Reach for `slice` when immutable positional manipulation matters — like the menu challenge where you were inserting and removing at specific indices simultaneously. Never force destructuring for dynamic removal — it's the wrong tool and will cost you more code than it saves. Default to `filter`. Reach for `slice` when position drives the logic. Use destructuring for removal only when the position is hardcoded and will never change.


**Key rules:**
* ? `...rest` in destructuring → always last, captures remaining as array
* ? Spread flattens one level only — nested arrays stay nested
* ? `slice` end index is exclusive — `slice(0, 2)` gives index 0 and 1 only
* ? These patterns never mutate — always produce new arrays
* ? Reach for destructuring when positions are known; reach for methods when conditions drive selection


**The decision tree:**
* ? Position known? → destructuring + spread
* ? Position unknown? → findIndex first, then spread + slice
* ? Condition-based selection? → filter/find, then spread
 */

// ~ Turn Objects Into Flexible Arrays

/**
 * @ How do we iterate over objects ? How do we loop over all of the key-value pairs to get all of the data ?
 * * Conventionally it was done using the for-end loop, this is one way to iterate over an object to get its object data.
 * ? As compared to arrays we're quite limited here in our ability to iterate over object data in different ways, as object doesn't have methods as well that would've allowed us to work with it.
 */

const obj = { one: 1, two: 2 };
for(const key in obj){
  // console.log('key', key, 'value', obj[key]);
  // ! or do whatever with the key.
}

/**
 * # In many cases we may find it necessary to convert our object data into a more flexible data structure namely array data. Particularly if we want to make use of all of the array methods to transform our data in a more dynamic way. And with the help of some built-in object methods we can convert objects into arrays in 3 different ways.
 * * Object.keys(), Object.values(), Object.entries()
 */
 
// ! Way-1 Object.keys() - first of these methods to arrive to the language. It returns an array.

/**
 * @ Object.keys() - Allows us to take the keys of an object and turn them into an array. Since keys and objects are always strings when they become array elements they'll be strings there as well.
 * ? But what is its use-case ? Why would anyone want to use it ?
 * # We can actually use our key's names earlier we haven't had the ability to get access to the keys of objects themselves, just their corresponding values, this method gives us the ability to check whether a given property exists.
 * * But how do we check to see that our object includes a key with certain name? - includes method. What if we want to get the values from the given object using Object.keys().
 */

const user = {
  name: 'ayush',
  age: 23
}

// console.log(Object.keys(user));

// * this way essentially helps us in a good way to see whether a given key exists on an object or not.
const ageExists = Object.keys(user).includes('age');
// console.log(ageExists);

// ? We can map over key elements and use property access with the original object to get them.

const values = Object.keys(user).map(key => user[key]);
// console.log(values);

//! Way-2 Object.values() - There's a much easier way to just get the values of an object, above map code can be replaced by this.
// console.log(Object.values(user));

/**
 * @ What can we do with Object.values()? or use ?
 * ? If suppose we've an array that contains an user's monthly expenses, with so many properties how do we get a sum total of all of these combined expenses. We can do it using a for-end loop, but it is not as easy as throwing all the values into a single array. Plus we know how to get sum of numbers in an array using reduce().
 * # It is great to use Object.values() when one needs to be more flexible and get a way to work with all of the values of a given object.
 */

const monthlyExpenses = {
  food: 400,
  rent: 1700,
  insurance: 550,
  internet: 49,
  phone: 95  
};

const monthlyTotal = Object.values(monthlyExpenses).reduce((ax, expense) => expense + ax, 0);

// console.log(monthlyTotal);

// ! Way-3 Object.entries() - Allows us to iterate over entire object, both keys and values.

/**
 * ? It gives us an array of arrays. So what is the use of having both keys and values within a new array ?
 * * If we had a far more complex object, maybe nested one with a bunch of user data, the following users object is actly that. For each user it has a corresponding ID as its key. Suppose you need to get very specific data from the users object.
 * @ Suppose one wants to get very specific data from the users object, get name, age, ID but only for users whose age is greater than 20.
 * # If we reckon from observation the objects section, we wouldn't have any convinient way to extradite object data from a nested object, this is the problem which Object.entries() solves exactly without any issues. Also after getting anything in array easily use method chaining to get the job done.
 */

const users = {
  '2345234': {
    name: "John",
    age: 29 
  },
  '8798129': {
    name: "Jane",
    age: 42
  },
  '1092384': {
    name: "Fred",
    age: 17 
  }
};

// ? Here we exactly need to is that we need to transform the data here to an array of objects, an array of user data expressed as an object which we also want to filter based on a condition.
Object.entries(users).filter(age => age > 20);

// * Can Use map and filter chained.

const usersOverTwenty = Object.entries(users).reduce((ax, [id, userData]) => {
  if(userData.age){
    ax.push({ ...users, id})
  }
  return ax;
}, []);

// console.log(usersOverTwenty);

/**
 * # Tip for doing map and filter transformation at the same time, we know they both can be implemented using reduce. So since both are reduction operations, both of them can be replaced with a single reduce. Most of the times array method chaining can be replaced by using reduce. For the above operation we have used array destructuring within the parameters of the callback function to get the ID and the user data. We then put the array element in our final array to conditionally use it. Then if condition satisfied we spread in the users object properties to the new array and the corresponding ID. 
 * * In most JS frameworks its ideal to have sets of data such as the above mentioned consisting of array with objects as their elements particularly to iterate over to be able to easily display content such as usersOvertwenty to the users at the browser. So When you're in a situation where you have a more static data structure like an object but need to manipulate its content  in a more dynamic way, look into using one of the Object.keys, vlaues, entries kind of way. This would make you access everything on the object plus have the ability to chain on any additional array methods to get the job done, or replace them with a single reduce.
 */

// ~ Get Unique Sets Of Data 

/**
 * @ For the restaurant app we're now letting users to suggest new dishes to be added to the menu, customers can suggest as well, so we've taken those suggestions as an array, but we've some repeating entries.
 * * Our task is to get a list of unique dishes from this data to consider for the restaurant. For such tasks in ES6 data structure called as set was added to the language.
 * ? A set is a special objec type where each value within it can only occur once. It enforces uniqueness of its elements, like arrays we can add whatever data-type we like to a set. Also when a set is initialized the order is preserved.
 */

const customerDishes = [
  "Chicken Wings",
  "Fish Sandwich",
  "Beef Stroganoff",
  "Grilled Cheese",
  "Blue Cheese Salad",
  "Chicken Wings",
  "Reuben Sandwich",
  "Grilled Cheese",
  "Fish Sandwich",
  "Chicken Pot Pie",
  "Fish Sandwich",
  "Beef Stroganoff"
];

// console.log(new Set([1, 2, 3]).size); //3
// console.log(new Set([1, 1, 3]).size); //2

// # So if we replace the primitive data-type elements from the set with some object data type instead. 

// console.log(new Set([[1], [1], [3]]).size); //3

/**
 * ! Why doesn't the set throw the duplicated value out and consider unique elements ?
 * ? Because set can't compare objects by value to whether they're equal, even if we can see that they are equal. Again this is because objects, arrays are reference types or object types, means all in a sense unique. Remember that set doesn't make objects with the same properties unique. It is very alike an array as it doesn't include keys. So to get the values of a set we've to iterate over it. Like with an object or map a for-of loop can be used to do so. Iterating over a set is even easier than looping over object data.
 * */ 

const numbs = new Set([[1], [2], [3]]);

for (const num of numbs) {
  console.log(num);  
}

/**
 * @ Still how does it enables us to get unique array values ?
 * * Normal objects can be turned into arrays using certain methods, similarly set can be easily converted into an array, with the help of the one and only spread operator. As the ... works with any iterable, so to spread out an object into its constituent elements, the rquirement is that it be iterable. ... converts sets into arrays. Convert customerDishes array to just unique elements using sets.
 * # Whenever there is a requirement to just get the unique values of any set of data, try to come up with a solution using set. Especially with the trick of spread operator that we've used below. Instead of having to manipulate arrays with methods like filter, we can instead use such data structures to give us the same solution
 */

// new Set(...customerDishes, 'newDishInNewArray');

// ? Below we've wrapped the set into a new array and spread all of its unique set elements into that.
const uniqueDishes = [...new Set(customerDishes)];

// console.log(uniqueDishes);

// ~ Use New, Immutable Array Features

/**
 * @ Generally the way to iterate over arrays is to use a for-loop. Try to use different tools which are most appropriate to the job and provision a readable code, for that below for-loop is compared with a snippet below it to compare both of them. As both do exactly the same thing.
 * 
 */

// * Snippet-1 Traditional For-Loop
const numbers1 = [1, 2, 3, 4, 5];

for (let i = 0; i < numbers1.length; i++) {
  console.log(numbers1[i]);
}

// * Snippet-2 the .forEach() method.

numbers1.forEach(number => { 
  console.log(number); 
});

/**
 * # Conclusion: Make full use of the array methods that are covered particularly the ones that allow us to create and update arrays immutably, additionally the spread operator. Mastering all these allows you to write more simple, more precise, more predictable and ultimately more powerful. You don't need to know all of JavaScript to master it. Look for the features that help you write better code easier.
 */