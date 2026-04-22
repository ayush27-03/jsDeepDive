// ~ Covers Section 7 of the Scrimba JS Deep Dive

/**
 * @ JS has tremendous powers when used at the browsers. It has the ability to change virtually everything in an HTML document both the structure and styling. But to do that JS needs to be able connect with the HTML and CSS and this is where DOM comes into play. DOM - Document Object Model
 * ? As we know we can access global object window from anywhere in the application, we can use its property document, this property represents all of the HTML documents as objects that can be modified in particular by JS.
 * * One can visualise the DOM to be a tree and each element in a HTML document are called nodes. The HTML head and body tags are all element nodes, and if there's any text inside each element they form individual nodes as well called as text nodes. DOM represents the HTML by turning them into obejcts. 
 * # Each node in the tree is made into an object by the DOM that we can interact with through JavaScript. From the document object one can find properties to get access to the most important nodes representing the head as well as the body tags. Nodes are just objects.
 */

// console.log(document.body);
// ! execute in browser, it shows the body tag. But it actually is an object and has number of different available methods and properties.

/**
 * $ What can be done using the DOM ?
 * $ Dynamically add static HTML - like adding some text to the page.
 * $ Changing the styles of the page - all the styles are linked to the nodes and are available primarily on a single property called style.
 */

const p = document.createElement('p');
// @ This method can create any valid HTML element. We pass in p to create set of paragraph tags. Stored in variable.

p.innerText = 'Hello World';
// * This property controls the text content of the elements. There is no worry to do this immutably.

// document.body.append(p);

// document.body.style.background = 'black';

// p.style.color = '#fff';

// p.addEventListener('click', () => console.log('clicked'));

/**
 * ? How to get individual and multiple elements from the DOM ? If an element has the ID attribute we can get it by using the following:
 * * Elements got to have unique element ID values. If we want to have multiple set of elements share a given set of styles, we can apply them with a class which can be used multiple times, not an ID.
 */

// const el = document.getElementById('home')

// console.log(el);

// const links = document.querySelectorAll('a');
// $ Gets you multiple elements like the links at the header of the index.html.

// const links = document.querySelector('a');
// @ Gets you a single link

// console.log(links);
// ! we get a NodeList - it is a type of collection that is provided to us and it has properties that can allow us to work with it in certain ways. Example: we can iterate over it as follows

// links.forEach(link => {
//   console.log((link));
// })


/**
 * @ What if we want an individual link ? But points to the login route - we get our nodelist of elements iterate over it and then put a conditional over it.
 */

// links.forEach(link => {
//   if(link.matches([href="/login"])){
//     const loginLink = link;
    // console.log(loginLink);
//   } 

  // ? This method, takes a selector and we can provide a condition we provide it with the selector that our condition meets up to. TO make a slector based off of an attribute.
// })

/**
 * * Apart from those, getElementsByTagName we got alternatives.
 */
const divs = document.getElementsByTagName('div');
// console.log(divs);
// ! gives us an HTMLselection. The thing is that querySelectoAll is superior to such alternatives because of its flexibility of what we can provide as a selector, we can include any valid CSS selector or rule to querySelector and querySelectorAll.

// ~ Creating and Modifying HTML elements

/**
 * $ To have the ability to create new elements with JS, we already know createElement, we can create element of any tag.
 * * Let's say we're making a new post.
 * */

// const newPost = document.createElement('div');
// newPost.className = 'top-post';
// newPost.innerHTML = "<strong> This is a new post </strong>"

// document.body.append(newPost);
// ! or
// document.body.prepend(newPost);

// ? Getting the first post from the document.

// const firstPost = document.querySelector('.post');

// console.log(firstPost);

// firstPost.prepend(newPost);

// Challenge: 
// 1. Update text in the Scrimba mini-browser to match the title of this cast
// 2. Create an h2 with class 'tagline' and text "I can create HTML elements!"
// Add it right under the modified text.

// const title = document.querySelector('h1');
// title.innerHTML = "Creating and modifying HTML elements";

// const tagline = document.createElement('h2');
// tagline.className = 'tagline';
// tagline.innerHTML = 'I can create HTML elements!';

// title.append(tagline);

// ~ Dynamically Add CSS Styles

// const post = document.querySelector(".post");

// console.log(post.style);

// post.style.display = 'none'; 
// firstPost.style.backgroundColor = "orange"; 
// ! Values provided must be style declarations as a string.

// firstPost.style.margin = '30px';

// console.log(firstPost.className);
// ? Gets all of the classes as a string, logically we see 'post'

// * So how to remove a class ? there is also methods like add and toggle

// firstPost.classList.remove('post');

// ~ Understand and Work With Events

// const post = document.querySelector(".post");

//  @ What if user wants to have a feature such that when a post is clicked then they can edit the post. To have such behavior we need to we need to set up an event.

// post.addEventListener('click',event => {
  // console.log(event);
  // console.log(event.target);
  // console.log("Do you want to edit this post ?");
  // });
  
  /**
 * $ This takes 2 arguments a string event, event that we're going to listen for, and a callback function which determines what should happen when the event takes place. In the parameters of the callback we get access to data about the event from the event object, info about which can be seen with a log.
 * # Event is an object that includes a bunch of information about the event itself. Most important poece of information that comes from the event is the target. It tells us on what element we clicked.
 * @ But how can we set up the event listner on all of the elements having same class. We can iterate over the querySelectorAll returned nodelist and add event listner for each element.
 * ! If you are wondering that querySelectorAll and then using that variable to add the listner but that won't work as event listner can't be set up on a node list. But you can for an individual DOM.
 */

// const posts = document.querySelectorAll('.post');
// posts.forEach((post) => {
//   post.addEventListener('click', event =>{
//     console.log("Do you want to edit this post ?");
//   });
// });

/**
 * ? The problem with this way of adding event listner is that ot's only going to give us the post when it first queries for it. In other words, it gives us a static list. So if list of posts were to change, if we're to add new post dynamically, then querySelectorAll won't pick up that and we wouldn't have the click event registered for any of the future posts to follow. So how to fix this ?
 * * Instead of registering events on each of the individual posts from querySelectorAll, we can fix this by putting an event listner at the document body.
 * ! But that would also cause a problem as clicking anywhere would generate a log. We only want to tell the user to edit the post only when they click on the posts. So how to detect or provide some logic for this to check to see whether we are infact clicking on a post element?
 * @ We can provide some logic within the event callback. We can use the matches method.
 */
/*
document.body.addEventListener('click', event => {
  if (!event.target.matches('.post')) return;
  console.log('Do you want to edit this post ?');
})*/
// ! Doesn't work still. Why ?

/**
 * $ The problem is due to the nature of matches(), it just is going to give us an exact match. Note that when we're clicking on each post and logging event.target, it was not giving us the parent div, the class of post. Instead it was us the h2 or the p. 
 * ! How do we get basically the closest parent element ?
 * # Instead of using the matches method we can use the method closest - another very helpful method available on elements and enables us to click anywhere. This enables us click anywhere within a post within the confines of a post. No matter whether its the title or the paragraph.
 * @ Apart from click there are tons of events in JavaScript. One is mouseover - when we mouse over a given area, mouseout - when we exit a given area, keyup - whenever user clicks, keydown - when a user presses down, keypress.
 */

document.body.addEventListener('click', event => {
  if (!event.target.closest('.post')) return;
  console.log('Do you want to edit this post ?');
});

