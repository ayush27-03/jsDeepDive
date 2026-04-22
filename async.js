// ~ Covers Section 8 of the Scrimba JS Deep Dive

/**
 * # All of JS written up until this point works in the order as expected, what happens if certain operations take an unknown amount of time to execute ?
 * * In fact major applications have operations that take an unknown amount of time. And such operations are called asynchronous or async. Async JS is the way to develop impressive dynamic JS applications.
 * ? In many apps it is useful to be able to detect where a user is located. Like in a restaurant app to suggest nearby restaurants such a feature is called geolocation. And it is a tool available on the window object.
 * $ Geolocation gives us a number of helpful methods to get the user's position in the world. Like getCurrentPosition() -> it accepts a callback function which will be given the position data when it's retrieved.
 */
/*
navigator.geolocation.getCurrentPosition(position => {
  console.log(position);
})
console.log('done');*/
// ! to know when the process is done.

/**
 * * Instead of getting position first and done later we see vice-versa and this happens everytime.
 * @ In JavaScript as one line of code is being executed, it can still move forward in our proogram and run the code that follows. This is asynchronous code. setTimeout(code) where we wait for sometime before executing certain code and addEventListners are some examples of async JS that we dealt earlier with. They don't stop entire program and can still be used.
 * # Async code is non-blocking means a program can continue to work while JS is doing things like fetching the user's position. Below is a brief about how the above executed async operation is handled for getCurrentPosition().
 * ! We saw that the problem with the callback pattern is that we couldn't expect code after the function to run afterwards. What to do if we want to run any code afterwards ?
 * ? One solution is we can put the code to run afterwards inside the callback as well. But if rest of the program depends on the position data then all of our code must be stuffed into the one callback function - that isn't a good way to organize code.
 */
/*
navigator.geolocation.getCurrentPosition(position => {
  console.log(position);
  console.log('done');
});
*/ 

/**
 * $ Also if we had multiple asynchronous operations that we have to perform after getting the position, many other async operations use such a callback based approach. So let's assume we need to get restaurants based off of the position, the structure could be as follows:
 */
/*
navigator.geolocation.getCurrentPosition(position => {
  console.log(position);
  getRestaurants(position, restaurants => {
    console.log(restaurants);
    console.log('done');
  })
});
*/
// ! Problem: Program is poorly organized, as the remaining program has to be stuffed into the last callback with little ability to manage it. Such a highly nested structure that emerges with multiple callbacks is called callback hell.

// @ Final problem with callbacks - long standard for creating async operations in JS is that when using multiple callback based functions we create a hierarchy of functions that are dependent upon one another to resolve successfully. Plus mis-error-management and no info about the execution of the functions, just deal with the data and hope that the program doesn't break in the process - this is specifically called as inversion of control problem, means we don't have control of our program and giving it to the callbacks and just hope resolve.

// ~ Fix Callback Hell With Promises

/**
 * ? What are promises ? Why were they created ? How they work ? What benefits do they bring ?
 * * Promises were added to the language in ES2015 to make dealing with asyn code easier. Promises tell us the status of the async code that we're executing so we can off and do what we need as it's been resolved and once it comes back as either fulfilled or rejected we handle either outcome. Unlike the callback based pattern, promises are powerful as they give us control. .Here's how they work.
 * $ To the promise constructor function we provide a callback function, fundamentally normal promises still employ callbacks. A callback that gives us control over how our codes resolved through 2 arguments - resolve, reject.
 * # We can provide any kind of function we want to the callback, but using arrow function gives brevity. From the restaurant analogy states of a promise could be emphasised as pending, fulfilled and rejected.
 * ! But how does a promise change from one state to another. or how to have the promise to have the value pending by default and we got to wait for it to be resolved ?
 * ? A promise that is created needs to resolved manually depending on the operation's result. That's where 2 arguments come into play as they both are functions themselves.
 * @ Resolve is a function that allows one to change the status of a promise to fulfilled. Reject is a function that allows one to change the status of a promise to rejected.
 */

// const promise = new Promise((resolve, reject) => {
  // setTimeout(() => resolve('done'), 1000);
  // setTimeout(() => reject(Error('Promise Failure')), 1000);
// });

// console.log(promise);

/**
 * * We get an instance of the promise with the initial status set to pending, however the promise wasn't resolved with the passed value.
 * $ We can create a promise using the constructor function but how do we listen for changes with our promises for when the promise is either fulfilled or rejected ?
 * @ As from prior learnings, constructor functions create objects or instances which have their own properties and methods, all created promises can invoke 2 methods - then and catch. Both of which accept their own function.
 * ? So when resolve is called the code execute's the function that's passed to the 'then' method, and if reject is called the code will execute the function pass to the catch method. Note that for every promise only one of resolve or reject function can be executed. Also we can use method chaining for then and catch.
 * ! We can't have a promise call resolve twice or call both resolve and reject, as a promise is either fulfilled or rejected.
 */
// console.log(promise.then().catch());

// promise.then(val => console.log(val)).catch(error =>console.error(error));
//# As the promsise was resolved we get the log 'success'. But how do we get the value that we have passed to the resolve ? From the parameters we get those values. No browser support for it isn't perfect. A new promise method called as finally exists as well. 'finally' enables us to run the code when the promise is resolved and regardless of whether 'successfully' or not.

// promise
//   .then(val => console.log(val))
//   .catch(error =>console.error(error))
//   .finally(() => console.log('done'))
// ; 

/**
 * $ So earlier callback based example could br resolved by promises in the following way.

navigator.geolocation.getCurrentPosition(position => {
  console.log(position);
})
console.log('done');
*/

// const geoPromise = new Promise((resolve, reject) => {
  // navigator.geolocation.getCurrentPosition(position => {
  //   resolve(position);
  // }, error => {
  //   reject(error);
  // });
  // navigator.geolocation.getCurrentPosition(resolve(position), reject(error));
// });

// geoPromise
//   .then(pos => console.log(pos))
//   .catch(error => console.error(error))
//   .finally(() => console.log('done'))
// ;

// # To make the above code more succint we can just pass resolve and reject as references to the success callback and the error callback respectively without having to give them as entire functions. 

// $ Challenge is to write a function that works like setTimeout but is made as a promise
//? I need to process the type of the handler and resolve if the handler callback is a function then I got to return its result after 'time' to the promise.
// const pause = (handler, time) => {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => resolve(handler()),time);
//   }); 
  // checkHandlerStatus
  //   .then(success => handler())
  //   .catch(error => console.error(error))
  //   .finally(() => console('exxecution complete'))
// }

// const alm = () => {};

// console.log(typeof(typeof(alm.__proto__)));


// pause(() => console.log('hi'), 2000).then(() => pause(()=>console.log('ayush'), 2000));

/**
 * * To build a weather application we would need weather data. How can we get weather data ? APIs are the engine behind any real application wich relies on special data or services to add functionality.
 * # API stands for application programming interface - it's a means for a software to communicate with other software. APIs gives us ton of properties and methods. Even the window.navigator.geolocation can be referred to as an API in itself. It is a helpful service.
 * ? When it comes to getting a specific type of data that's external to our app, we can often use a special API called a REST API. If one can think about a type of data, a REST API has already been made for it. Now to get that data we use JS to make a network request also known as an AJAX request.
 * @  REST APIs give us the ability to perform CRUD operations when working with remote data. 
 * $ To create a new piece of data with the REST API, we have to perform a POST request. POST is the name of the HTTP method, which is a piece of data that tells the API what we want to do. Using POST to send a request will cause the REST API to create a new resource, similarly for READ we use GET, for UPDATE we use PUT/PATCH and to delete a resource remotely we perform a DELETE request. 
 * @ Both POST and PUT/PATCH require data to be provided on the request to be able to create/update the resource, while GET/DELETE requests just require either the GET/DELETE method to be provided without any data to get or delete a certain piece of data respectively.
 * * When does one need to interact with APIs ? - when the app calls for it. The following encompasses REST APIs and how to make network request to them.
 */

/**
 * ~ REST APIs 101
 * ~ Go to http://jsonplaceholder.typicode.com/posts, when you go there you've used an API that gives us post data from a blog API.
 * ~ We make a network request, simply by using a browser which performs a GET request and then the data is returned to us that was requested.
 * ~ The data that we get back from this is known as JSON data, which is the primary format, data is sent over the web through these requests, and JSON stands for JavaScript Object Notation, which is not the same is JS Objects.
 * ~ Data conversion to and from JSON is important. Now instead of using a browser, one needs to use JS to get that data and put it in an application.
 * ~ To make all kinds of requests we're going to use a new tool available on the window API called fatch.
 * ~ fetch() - URL that we want to make a request to and that URL is called an API endpoint.
 * ~ For working with any REST APIs one is given documentation to know how to work with it.
 * ~ For the above blog data we can got to jsonplaceholder.typicode.com - here anyone can see all of the routes or possible endpoints that we can make requests to as well as the appropriate HTTP method to use for each of them.
 * ~ REST APIs are always going to use same HTTP methods, get, post, put/patch, delete.
 * ~ But names of the routes are specific to that API. See documentation for guidance.
 * ~ In the following we make a get request to the /posts/1 endpoint. To fetch us a single blog post. Understand that fetch is the simplest request to make with fetch.
 */

// const request = fetch('https://jsonplaceholder.typicode.com/posts/1');
// console.log(request);
/**
 * ? We get a promise as a result which emphasises that how they are embedded into several tools and make tasks easier when working with the REST APIs.
 * * Now if the request was successful, we can chain on .then() and now what does it give us ? for every request that we make we get a response. Which is an object that includes a lot of information.
 *  */ 

// const data = request.then(response => console.log(response));
// console.log(data);


// request.then(response => console.log(response));

/**
 * # The promise is yet not resolved. Virtually in all cases when we need a response back from the request, we want the data from the part of the response known as the response body. - the stuff that we wanted in making the request. In this case the post.
 * ! Many a times the response body is not in the form that we need. we often need to convert it to a format that JS can handle, as we're getting JSON data.
 * $ fetch has certain methods that help us convert the response body to data to a usable format. We can apply a method on the response called as json and call it as a method not a property. Note that .json() method gives another promise which again needs to be resolved with another 'then' callback.
 */

// const rawData = request.then(response => response.json());

// const actualData = rawData.then(data => console.log(data));
// ? This is where we get the actual data. And we get it as a JS object. One can interact with it as if interacting with any normal JS object. 

// console.log(actualData);

/**
 * * There are other types of network requests that can be made using fetch. Eventually the requests would be complex - like adding a new blog post.
 * @ For POST request /posts - route to be used. Until now as default type of fetch API request/method is GET request so we were providing only the endpoint, for anything other than GET we got to pass an object of configuration objects option as 2nd argument.
 */

// const blogPost = {
//   title: "Cool post",
//   body: "efneoeoeneono3",
//   id: 1
// }

// const request2 = fetch('https://jsonplaceholder.typicode.com/posts', {
//   method: "POST",
  // ? As this is we creating a POST request and it creates a new resource we are to provide the blog post data with the request specifically as JSON data. 
  // $ to do exactly that we got to embed the headers object which would exactly have the info abou the content type and data.
  // headers:{
  //   "Content-Type": "application/json"
  // },
  // body: JSON.stringify(blogPost),
  // # Now according to the documentation there is a requirement of an object that contains the properties like a title, body and user ID. We can make a simple object then convert that JS object to JSON it and pass it in. We provide that to the body property.
// });

// * Following is where we are resolving the fetched promise response.

// const rawData2 = request2.then(response => response.json());

// const actualData2 = rawData2.then(data => console.log(data));

/**
 * ? What is the difference between GET request and POST request.
 * # Main difference is the inclusion of the 2nd argument, an object that includes the method and appropriate headers and request body.
 * ! What if we have promblem with the request, like even for the simpler GET request ? Suppose we gave the endpoint incorrectly.
 * $ The fetch promise is going to resolve even if one gets a failing status code, a failed request. Even if we had a failed request, it's not going to run the catch callback if we had one. So we can use a property that comes with the response called as ok(response.ok), see implementation below for better understanding.
 */

// const checkErrorRequest = fetch('https://jsonplaceholder.typicode.com/pots/1');

// fetch('https://jsonplaceholder.typicode.com/posts/1')
//   .then(response => {
//     if(!response.ok){
      // @ It would be set to true indicateing a successful response if it has a status code in the 200 range. And if not then response.ok is set to false meaning the request failed.
      // throw Error("Failure!!");
      // * Now that we've thrown an error then the catch callback can immediately catch it. We could provide our own message for errors but better approach is to provide the status code so that gives us actual information. 
      // throw Error(response.status);
      // ? Any error that has code in the 400 range means, problem is with how the request was made which might be users or devs fault. And if it is in the 500 range means the server had a problem - not our fault.
  //   }
  // })
  // .then(data => console.log(data))
  // .catch(error => console.error(error))

// const checkErrorData = checkErrorResponse.then(data => console.log(data)); 

// https://github.com/public-apis/public-apis - for practice.

// Challenge: 
// The JSON Placeholder API has /users endpoint, 
// just like the one we saw in the tutorial for /posts
// Get the user with ID 3 and log their name and company they work for.
// Handle errors if something does not quite work. 
// Here's the endpoint: https://jsonplaceholder.typicode.com/users/3

// const creq = fetch('https://jsonplaceholder.typicode.com/uses/3')

// const actualData = creq.then(resp => {
//   if(resp.ok)
//     return resp.json();
//   else
//     throw new Error(resp.status)
// }).then(dataFromResponse => console.log(dataFromResponse));

// actualData.catch(error => console.error(error));


// fetch('https://jsonplaceholder.typicode.com/usedrs/3')
//   .then(userDataResponse => {
    /**
     * # Remember that then, catch are all callback FUNCTIONS you have to retuen the response is it is arriving, before writing the 2nd then always log what response you're receiving.
     */
  //   if(!userDataResponse.ok){
  //     throw new Error(userDataResponse.status);
  //   }
  //   return userDataResponse.json();
  // })
  // .then(userData => {
    // const {name} = userData;
    // const {name} = userData.company;
    // console.log(""{name} {name});
    // const [Object.entries(userData.company), Objec] = userData; - wrong
    // const [id, ...userData, company] = userData - wrong rest operator comes last
    // const {id, userData.company.name} = userData - wrong
  //   console.log(`${userData.name} works for ${userData.company.name}`);
  // })
  // .then(({name, company:{name: companyName}})=>{
  //   console.log(`${name} works for ${companyName}`);
  // })
  // .catch(error => console.error(error))

// ~ Dead-Simple Promises with async-await

/**
 * * Using Promises, fetch API, HTTP methods to get and change external data. The following is how we earlier used the json placeholder api to get data about a blog post
 */

// fetch('https://jsonplaceholder.typicode.com/posts/1')
//   .then(response => response.json())
//   .then(data => console.log(data));

/**
 * ? Can we write the fetch promise in way that don't force us to write multiple callback functions everytime ? Can we write it just like synchronous code ? where promise is resolved and immediately put into a variable just like others in JS
 * * So we use a different syntax for working with promises, first we create a function that declares what does one want the promise to do. 
 * @ We want this function to resolve the promise and in order to tell it that's what we want we use the keyword async. When we use it the function always returns a promise. Any function prepended with the async keyword automatically returns a promise.  
 */

// async function getBlogPost(){}
// const getBlogPost = async () => {}

// async function getBlogPost(){
  /**
   * $ When using the async keyword if we don't get an error, there's means no error within the function body when it's executed the promise is going to be resolved successfully.
   */
  // return 'works here too !'
  // # Unless the above value is an error it is going to be passed to the 'then' callback. The return here works like the resolve function.
// }

// getBlogPost().then(value => console.log(value));

/**
 * ! But how does the async keyword work with promises ?
 * @ If we switch back to the old way of writing a promise, and mimic an API call with the setTimeout(). Apart from callback passed to the setTimeout there are 3 functions that are being created to resolve the request. Which is a lot of code for resolving one value.
 * * What if instead of using then and finally we could tell the function getBlogPost to pause until the promise is resolved. And after that put that value in a variable and only then continue the function to the end to run the done console log. We use the await keyword.
 * # Await keyword - It pauses the code on the line it's used. Resolves a promise when placed before a promise and allows us to immediately use the resolved value as we like and then resumes the function. Now we can call the function without using the external then or catch callbacks, code runs synchronously.
 * ! Understand this is just wrapping of promises in a better syntax, also one can't resolve a promise with await unless it is within a function prepended with the async keyword. Await can't work without async.
 * ? There is a future possibility to use await without functions and this is a proposal to the language called top level await to just use await on its own at the top of the program. 
 */

// async function getBlogPost(){
//   const promise = new Promise((resolve, reject) => {
//     setTimeout(() => resolve('blog post'), 1000);
//   });
//   const resolvedPromise = await promise
//   .then(value => console.log(value))
//   .finally(() => console.log('done'))
//   console.log(resolvedPromise);
//   console.log("done");
// }
// getBlogPost();

// async function getPost(){
  // const promise = await fetch('https://jsonplaceholder.typicode.com/posts/1')
  // console.log(typeof(promise));
  // const jsData = await promise.json();
  // console.log(jsData);
  // return jsData;
  // ! always retuen the promise and make another async function with await to resolve the returned promise.
// }
// getBlogPost()
// console.log(getBlogPost());

// async function extractor(){
//   const data = await getPost();
//   console.log(data);
// }

// extractor();

// ~ Catching errors with async-await

/**
 * $ Async functions come up with errors as well so the following shows how to handle them. 
 */

// async function getPost(){
//   const promise = await fetch('https://jsonplaceholder.typicode.com/posts/56')
//   const jsData = await promise.json();
//   console.log(jsData);
// }
// getPost();

// async function returnAsync(){
  // ! For the implementation, we cause the promise to fail. Better way is to is just Promise.reject() - immediately rejects a promise.
  // await Promise.reject();
  // console.log("hi"); //! is never going to run.
// }


// returnAsync();
// console.log(returnAsync());
/**
 * @ So the requirement is to figure out how to handle the error to know that we're getting one. Wehther for self or for users.
 * # The way to handle errors with async functions is exactly the same as the way we handle errors with synchronous code using the try-catch block. But how does it work ?
 * * Within the try part we run any code that is to be resolved successfully, and in the catch part we catch any errors if there are some. Make sure to pass the message in the reject method so that you can handle the error for a failed promise.
 * ? But how does this exactly work ? This works in the way that when we await within an async function on a promise that gets rejected, JS throws a catchable error, and you need to have some wat to catch it - try-catch. Benefit is that it can catch synchronous as well as asynchronous errors.
 * $ Remember that await keyword is the only thing that converts rejected promises to catchable errors. So suppose instead of await one returns the rejected promise - in such a case the catch is never going to run. One needs to use 'return await rejected promise' syntax to catch the error.
 */

async function returnAsync(){
  try {
    // await Promise.reject(Error('failure'));
    /* await Promise.resolve(Error('hi'));
      null.someProperty = true;*/
    // return Promise.reject(Error('failure'));
    return await Promise.reject(Error('failure'));
  } catch (error) {
    console.error(error);
  }
}
// returnAsync();
// console.log(returnAsync());

/**
 * @ Another way to catch errors, every function prepended with async returns a promise, we can remove try-catch as the regular .chain method chaining technique can be used to resolve the try-catch.
 */

async function runAsync1(){
  return await Promise.reject(Error('failure'));
}
// runAsync1().catch(err => console.error(err));

// ? Challenge: Create a function where one can make a request to a rest API, specifically the one that allows us to get users from GitHub, and suppose the github user doesn't exist so throw an error when it isn't successful.

async function getGithubUser(){
  // const res = await fetch('https://api.github.com/users/ayush27-03');
  try {
    const res = await fetch('https://api.github.com/users/foerhiuthfibfuierbf');
    // const data = await res.json();
    // console.log(data);
    // return await res.reject(Error('User GET failure message!!'));
    // ! You're aware of the nature of fetch about it returning a promise so you got to manually throw an error to catch it.
    if(!res.ok){
      throw new Error(res.status);
    }
  } catch (error) {
    // alert('Could not fetch user, try resetting your connection');
    // alert(error.message);
    console.error(error)
  }
}

// getGithubUser().catch(er => console.error(er));
// getGithubUser();

/**
 * * Why is not catching a promise a problem ?
 * # In many cases when a promise doesn't work as expected, we want to tell the user about it, the user of our application. SO that if possible then they could fix the problem, as maybe the error fetching problem could be due to some certain reasons and we could better tell them that in a modal or a pop up.
 * $ Challenge: Rewrite the GET API call from the previous challenge using async-await
 */
/*
fetch('https://jsonplaceholder.typicode.com/users/3')
  .then(response => {
      if (!response.ok) {
        throw new Error(response.status);  
      }
      
      return response.json()
  })
  .then(person => console.log(`${person.name} works for ${person.company.name}`))
  .catch(err => console.error(err))
*/


async function getBlogPost1(){
  try {
    const res = await fetch('https://jsonplaceholder.typicode.com/users/7')
    if(!res.ok){
      throw new Error(res.status);  
    }
    const data = await res.json();
    console.log(`${data.name} works for ${data.company.name}`);
  } catch (error) {
    console.error(error);
  }
}
// getBlogPost1();
