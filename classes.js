// ~ Covers Section 6 of the Scrimba JS Deep Dive

/**
 * * Classes are a very important part of creating applications. Used in lots of JS libraries and frameworks like React and Angular. They've emerged as a more simple means of sharing behaviour through the prototype, as a result classes are a very powerful way of sharing behavior across an app. We'll learn how to share features between classes and creating custom classes that allow us to get and set data we're storing on the classes. We'll learn how to fix problems with the this keyword with the bind method. All of it to use classes to build powerful applications.
 */

// @ What Are Contructor Functions ?

/**
 * ? Let's assume we're in middle of building an application for a school to manage their students. For each student we would want to keep track of some properties.
 * ~ we want to be able to dyanmically add subjects to the student's array, students are going to be able to add new subjects.
 */

const student1 = {
  id: 1,
  name: 'ayush',
  subjects: [],
  addSubject(subject){
    // ? Below we're taking previous array of subjects and spreading them into this new array. Adding the math subject to the end and then updateing the subjects property.

    this.subjects = [...this.subjects, subject];
  }
}

student1.addSubject('Mathematics');
// console.log(student1.subjects);

/**
 * ~ For such an application we're going to have tons of and they're all going to have objects like above and are going to be able to add new subjects to their subjects arrays as well.
 * # What is the problem with such structuring ? If we have a 1000 students to manage then we would have to add manually the method addSubject to all of the student objects. Additionally for each student we would have to individually write out their properties.
 * * What is the better way to create objects on demand and immediately provide behaviour to them such as our add subject method without having to directly add them on every single object ? - We use a special JS function that enables us to construct objects on demand and also share all of the methods that we want each object to have. 
 * ? It is called the constructor function - it has to be created with the function keyword. By convention their name starts with a capital letter. It represents the data, the objects that are made and not a specific operation like removeSubject().
 */

function Student(id, name, subjects = []) {
  // ! Not a normal function. One used to create objects.
  // ~ Here we model the student data that is going to be on each student object - use the this keyword. Which will represent the object that is going to be created by the constructor.
  
  this.id = id;
  this.name = name;
  this.subjects = subjects;

  //? this - whatever properties we wanted to be on the created object on this, then we pass them as parameters. To then put them on `this` we can create instance properties as above. Not returning those values, putting them on objects.
}

// # When calling the constructor we use the new keyword along with our arguments. Like any other function, we can provide default parameters, so if you don't want to be redundant by passing an empty array to the arguments one can set a default parameter value for an empty array like subjects = []. The new keyword gives us an instance/object. With new the object is implicitly returned from the function. So nt writing return is ok.

// console.log(new Student(2, 'max'));

/**
 * ~ How to give the objects the same behavior like above's addSubject() ?
 * * Using constructor functions also gives us the ability to share functionality through a special property called the prototype, to understand it, do understand that functions are ultimately just special JS Objects. So functions can have properties just like any other JS object type. 
 * ? We can chain the method we want to add for each generated instance with the constructor function's prototype property. Then we're gonna write this as a function expression.
 * $ Note that when writing the expression use function declaration with the function keyword as to access the data from the object itself using `this`. We should NOT use an arrow function as we've learned earlier that arrow functions doesn't have `this` in the current context, they instead get the lexical 'this'.
 * # Once the constructor function prototype has been updated, immediately all of the created objects that we've made are going to have access to the 'this' method directly on them.
 */

Student.prototype.addSubject = function(subject) {    
  this.subjects = [...this.subjects, subject];
}

const student2 = new Student(3, 'abrams');
student2.addSubject('Physics');
// console.log(student2);

// * Challenge: Make student3 using constructor function, add removeSubject method that allows one to remove elements from the subjects array that you pass to the function.

Student.prototype.removeSubject = function(subject) {
  // const [stdSubs] = this.subjects; // I tried doing the removal using pure ... but destructuring is little hard to think with dilemma that what if subject is not first/last.
  // const subIdx = this.subjects.findIndex(sub => sub === subject);
  // this.subjects = [
  //   // ...this.subjects.slice(0, subIdx),
  //   // ...this.subjects.slice(subIdx + 1)
  // ];

  this.subjects = this.subjects.filter(sub => sub !== subject);
}

student2.addSubject('Math');
student2.addSubject('Chemistry');
// console.log(student2);
student2.removeSubject('Math');
// console.log(student2);

// student2.removeSubject('Physics');
// console.log(student2);

// 1. create a new constructor function, Book, which logs books in the school library (id, title, author, themes[]), 
// 2. Add ids, titles and authors for your two favourite books. 
// 3. Use the prototype keyword to add a theme property to the  books. 
// 4. Add at least one theme to each of your books. 

// Beginning:

function Book(id, title, author, themes = []) {
	this.id = id;
	this.title = title;
	this.author = author;
	this.themes = themes;
}

const book1 = new Book(1, "Rime Of the ancient mariner", "Iron Maiden");
const book2 = new Book(2, "Pour some sugar on me", "Def Leppard");

Book.prototype.addTheme = function(newTheme){
  this.themes = [...this.themes, newTheme];
}

book1.addTheme('metal');
// console.log(book1);

book2.addTheme('glam metal');
// console.log(book2);

/**
 * ~ How does this prototype property of a function works? How is it immediately passing properties or methods to all of the objects, created by the constructor function ? 
 * $ Prototypical Inheritance - Each of the created objects from a constructor function inherits from its constructor's prototype, to understand it understand internal mechanics of JS objects. Every object has the prototype property. And it's used by the language itself to give the object data type certain properties and methods, it's unlike properties that are available on objects. Just doing Object.prototype can't be used to get access to it. See the difference below
 */
 
// console.log(Object.getPrototypeOf({}));

// * This will tell us what the constructor function was of the created object.
// console.log(Object.getPrototypeOf({}).constructor);

// ! returns [Function: Object]

/**
 * ? What happens if we use the object contructor function ? What will be returned to us ?
 * ~ If we ought to use object as a constructor function we call it using the following
 */

// console.log(new Object()); 
// ! returns {} - regular JS Object.

const std1 = new Student(4, 'brock');
// console.log(Object.getPrototypeOf(std1).constructor);

/**
 * # Based on the nature of objects as reference types it can be observed that why any changes made by the constructor function to its prototype will show up when we use the .constructor. Because whether an object is made by the original O constructor function or our own custom constructor function it'll point to that constructor it'll point to that constructor through this prototypical inheritance, as at their core objects are reference types.
 * $ Therefore they refere to their  constructor functions prototype and can access any of its methods. That is the reason why we are able to do Student.prototype and any method that we wanted to the prototype and it would immediately become usable for any of our instantiated objects. 
 * * An object may have a custom constructor function that created it, but ultimately prototypes form a chain leading back to the prototype of the original object, which gives all of the object's methods. The following is a visual of it, as if we use an alternate way of accessing an object's prototype which is the double underscore prototype property, it is shortened to duder proto.
 * ? It is almost like we're creating our own custom data type when using our constructor function to instantiate new objects, similarly other major reference types have their own prototypes, like function.prototype, array.prototype which gives respective types their appropriate methods. 
 * ! Never modify the original Object's prototype, if one does so it effectively changes the language itself and that can have untold consequences on the operations of one's program.
 * ~ So if one needs to add any functionality to your objects, one can always make a constructor function. Now we can observe how constructor functions perform the basis of a new construct within the JS language namely classes.
 */

// console.log(std1.__proto__);
// ! here we get the prototype std1 is immediately pointing to - the student function constructor. In fact following is the confirmation


// console.log(std1.__proto__ === Student.prototype);
// ! returns true

// $ To see that prototype forms a chain execute below.

// console.log(std1.__proto__.__proto__ === Object.prototype);
// ! returns true

// ? Object.prototype forms the end of the chain since all of the objects, methods and properties come from it. But what if we execute below?

// console.log(std1.__proto__.__proto__.__proto__);
// ! returns null

//  @ Easy prototypical inheritance with classes

/**
 * * As from previous topic we know how to make objects with shared properties and behavior with constructor functions and know how they work through the prototype chain and prototypical inheritance.
 * ? Classes came into the language in ES6. To properly understand classes proper foundation on what is prototype chain and how the prototype chain works is essential.
 * $ Essentially in JS classes === constructor functions operate in the same way. Remember classes are just the cleaner way to work with constructor functions and the prototype. This is proven by many JS libraries and frameworks like React and Angular that have adopted classes for helping developers make better applications.
 * # We can use classes to make applications with just plain JS. It's naming convention is same as constructor functions. Unlike constructor functions classes don't have () and parameters. Purpose of classes is the same as constructor functions - create objects with shared behavior or methods.
 */

/**
 * ~ But why to compare a class with a function aren't they different ?
 * ? No they aren't, classes are merely functions, we can check the type of created class using the typeof operator.
 */

// console.log(typeof(class std {}));
// ! returns function

/**
 * $ How do we pass data to classes ? If they are alike constructor functions but not take parameters ?
 * * Instead of having to declare methods on the prototype property, as earlier we had to do
 * ? function Xyz(){}
 * ? Xyz.prototype.methodName = function(){};
 * * we can write methods directly into the class body, using the exact same syntax as we do for objects. 
 * ~ to create properties we use a special method called the consructor, and this method should always be the first one that should be declared in the class if you need to create any properties. Why? it's purpose is to create a `this` context analogous to constructor functions method creation way.
 */

class NewStudent{
  // ~ properties
  constructor(id, name, subjects = []){
    // $ this works exactly like constructor functions, this is where we receive any arguments. 
    this.id = id;
    this.name = name;
    this.subjects = subjects;
  }

  // ~ methods
    getStudentName() {
    return `Student: ${this.name}`  
  }

  addSubject(){}
}

// ? To create a new student we can all our class or instantiate our class.

// console.log(new NewStudent(1, 'vivek'));

/**
 * # Note that instantiating classes come with some improvements over constructor functions, first is that we get an error if we don't use the new keyword. Second is that there are no commas after the methods. Class methods aren't properties unlike object methods, so remove any commas that you might have. Also note that methods included within the class body aren't going to be properties of the class. NewStudent.addSubject()-> is wrong.
 * ~ Where would you expect any method declared on our class to be ? - Yes those methods are going to be declared and available on the prototype.
 */

// console.log(NewStudent.prototype.addSubject);

/**
 * * Once we have an instance of our class, an instantiated object, then you can access anything off of it using the dot syntax. Access to both the properties that are made in the constructor, instance properties, as well as any declared methods. Currently everything on JS classes is public.
 * $ Also as of context, there is full access to the this context in the methods of the class body if one calls them directly on an instance of a class.
 */

const std2 = new NewStudent(5, 'john');
// console.log(std2.getStudentName()); 

// 1. A school's film club wants to store details of the films it has studied so far this year. Create a new class to do this. We want to store the following data about each film: id, title, director, releaseYear and genres.

// 2. Create two methods on the class: one for adding multiple genres to the films - addGenre(genre) - and one to get the title of the film - getFilmTitle().

// 3. Instantiate a new instance of the class using data from your your favourite film. Add at least 1 genre to your film using addGenre(), and get the title using getFilmTitle()

// Beginning:
class Film {
	constructor(id, title, director, releaseYear, genres = []){
    this.id = id;
    this.title = title;
    this.director = director;
    this.releaseYear = releaseYear;
    this.genres = genres;
  }

  addGenre(genre){
    this.genres = [...this.genres, genre];
  }

  getFilmTitle(){
    return(`Title: ${this.title}`);
  }
}

const film1 = new Film(1, 'durandhar', 'Aditya Dhar', 2025);

// console.log(film1);

film1.addGenre('violence');

// console.log(film1);

// @ Share Class Features with Extends

/**
 * ? Let's say we're building an application for a home goods store. The work is to be able to work on product inventory by virtue of creating a generic class called Product.
 */

class Product{
  //  ! Remember all products aren't eligible for a discount.
  //* Following are the instance properties.

  constructor(name, price, discountable){
    this.name = name;
    this.price = price;
    this.discountable = discountable;
  }  

  isDiscountable(){
    return this.discountable;
  }
}

const prod1 = new Product('Coffee Maker', 1990, true);

// console.log(prod1);

/**
 * ~ In this way continued instances of a set of products gets created for the sale. 
 * $ Now we're asked to add few properties and features to the created products - like the percent that'll be taken off of the price when the given product is on sale.
 * * In order to do that couldn't we just add the additional properties that we need to the product class and then recreate indicidual products ? There are 2 problems with this approach
 * # First Instance recreation woulf be a lot of work to do, depending on the amount to update. Second this contradicts how prototypical inheritance works. It was observed that we wanted all of the objects to inherit all the things they need and now we're going back.
 * ~ Instead of changing classes after one has created them can we just create a new class and take the stuff from the old one since we're aware of the shareable nature of prototpes. Can't we just link one classes's prototype with another - we can. We do exactly that
 * $ The name SaleProduct of below class signifies its relationship as an extension of the Product class. We use the 'extends' keyword so that the newer class can inherit/borrow all of the properties of another one by using a new keyword.
 */


class SaleProduct extends Product{
  /**
   * * super - a function that's used in the constructor method, that calls the constructor method of the class that we're extending.
   * ! If we don't call super then the parent instance won't be created and we won't be able to use the created instance.
   */
  constructor(name, price, discountable, percentOff){
    super(name, price, discountable);
    this.percentOff = percentOff;
  }
  /**
   * # As we can reuse or extend a given class for its intance properties, how about sharing methods from the extended class or parent class, as there might be a scope to get some additional functionality from the parent class.
   * * First check whether its discountable or not, if it is discountable we would want to show the sale price to our users. Otherwise we can tell users that product is not for sale.
   */

  getSalePrice(){
    // $ need to be able to execute method of parent class
    if(super.isDiscountable()){
      return this.price * ((100-this.percentOff)/100);
    } else {
      return `${this.name} is ineligible for a discount`;
    }
  }
}
const saleProd1 = new SaleProduct('Coffee Maker', 1990, false, 20);

// console.log(saleProd1);
// console.log(saleProd1.getSalePrice());

/**
 * ? Multiple properties seem like a great way to add properties to existing classes as well as share methods between them.
 * ! Changing behavior of parent class can unknowingly cause problems for the parent class. So try to keep classes as small as you can.
 * See https://reactjs.org
 * $ Class Instances, Instance Properties with constructor methods, use methods on the class bodies and extend parent classes - core learnings from classes until now. 
 * ! One of the major problems in JS is that there are no private properties by default. For any object all of the properties and methods are accessible by anyone, which means they can be mutated at any time.
 */

class NewProduct {
  constructor(name, price, discountable) {
    this.name = name;
    /**
    * * We can use another property to connect getter and setter with the property that we want to get an update. Users and other developers to not be able to access this property, this bridge property is for internal use only. To indicate to other developers that a property shouldn't be modified is by prefixing it with an underscore. Know that such a property shouldn't be used outside the class or directly mutated, and after setting an intermediate property, one can use getters and setters with the same name(no underscore) to access or update the value.
    */
    this._price = price;
    this.discountable = discountable;
  }
  /*
  getClearancePrice() {
    return this.price * 0.5;
    // ~ by deafault set to 50% off.
  }*/
  /*
  get clearancePrice() {
    return this.price * 0.5;
    // ~ by deafault set to 50% off.
  }*/

  // ~ Inside the setter the instance property's value can be changed.
  /*
  set newPrice(price){
    this.price = price;
  }*/

  // ~ The following was written after the above.
  get price() {
    return this._price;
  }
  
  set price(price) {
    if (typeof price !== "number") {
      return this._price;
    } else {
      this._price = price; 
    }
  }
}

const product1 = new NewProduct("Coffee Maker", 99.95, false);
// console.log(product1.price);
/**
 * * Issue is that any user of the class can access the property on an instance, and being an object its price property can be changed. Plus the methods can be broken if mutation is done and methods are mutated. See the below to understand better.
 */

// console.log(product1.price = 24);

// product1.price = {};

// console.log(product1.getClearancePrice());
// ! returns NaN

/**
 * ? So what can be done with public data on objects to prevent its data from being tampered with ? - We can use 2 special class features to help us out and those are getters and setters. 
 * $ A method of the class can be converted to a getter by making it represent like property of the class it'll still have its function like before. It would be still be a method and operate like that but we use it like a property. To create a getter just add the keyword get in front of the method.
 */

// console.log(product1.clearancePrice);
// ! This still doesn't solve the problem if someone were to set ting a value that's an invalid type. To fix that one needs to create a corresponding setter.

/**
 * # A setter works similar to a getter, it does the opposite. It's a method that works like a property. It accepts a single argument and changes a property rather than retrieves it. And since we use it like a property like getters, we don't pass the arguments using () as we don't have any. Instead we pass the value to the method by using the equals operator in front of the method.
 * ~ When you have a setter always comply to have a getter for it in order to retreive corresponding value that was just set. Getters and Setters can have the same exact names. But you can't have an instance property available inside the constructor function with the same name as getter and setter. 
 */

// product1.newPrice = 20;
// console.log(product1.newPrice);
// ! returns undefined


product1.price = 30;
// console.log(product1.price);
// ! returns the original price on {} but price = 30 then price still gets modified.

/**
 * $ So in the end it can be concluded that when particularly working at the client side of the application, none of our data is ultimately secure or private. To truly keep the data private it needs to be unavailable in our client side JavaScript at all. Getters and Setter and pseudo private properties is to signal other developers that certain properties are important and should not be used outside of the class.
 * ? Now with the NewProduct class implement a getter and setter for the product's name property, where the setter rejects any value that's not a valid name. 
 */

class ChallengeProduct{
  constructor(name, price, discountable){
    this._name = name;
    this._price = price;
    this.discountable = discountable;
  }

  get name(){
    return this._name;
  };

  set name(name){
    if(typeof name !== String){
      return this._name;
    } else {
      return this._name = name;
    }
  }
}

// const cProd1 = new ChallengeProduct('gel', 45, false);

// cProd1.name = 2;

// console.log(cProd1.name);

// @ Fix Context Problems With .bind().

/**
 * * Now let's assume all of the products of products class are made and big sale is finished and now we've to revise the site's UI, for each of the products user should be able to favourite them and have it stored in their account to view later and maybe purchase.
 * ~ We're revising the functionality so that only users that are signed in can do that. Otherwise tell them to sign in first. 
 */

const isAuth = true;
const user = {
  favorites: []
};

class SiteProduct {
  constructor(name, price) {
    this.name = name;
    this.price = price;
    /*
    this.favoriteProduct = () => {    
      user.favorites.push(this.name);
      console.log(`${this.name} favorited!`);
    } // -c2
    */
    this.favoriteProduct = this.favoriteProduct.bind(this); // -c4
  }

  /**
   * $ One has to be aware in binding the 'this' correctly in relation to classes to because we know that classes are also functions.  
   * # When the setTimeout function accepts the SiteProduct class's method property as a callback function it changed what 'this' was bound to within the method. From earlier concepts there are many such functions that accepts callbacks and implicitly changes the 'this' context. Some of them are array methods map, filter, reduce. -c1 and -c2
   * [].map(callback); 
   * function callback(){
   *  do something to array elements.
   * }
   * * Now if you really want to pass the function as a reference then do 
   * * this.methodName = () => {
   * * do what the method was doing
   * * } at the constructor function of the class and then remove it as a property. -c1 and -c2
   * ? So what if one doesn't want to stuff all of the class methods into the constructor as properties ? 
   * ~ In that case the better and more expressive solution to this problem is to explicitly set the 'this' context that the function refers to. That can be done using the .bind() method.
   * # Understand that after attaching bind to a function it's for all intents and purposes, bound to the provided 'this' context forever, whenever the functions used and cannot be lost. -c3
   */

  handleFavoriteProduct() {
    if (isAuth) {
      setTimeout(
        this.favoriteProduct // -c4
        // this.favoriteProduct.bind(this) // -c3
        // () => this.favoriteProduct() // -c2
        // this.favoriteProduct //-c1
        , 1000
      );
      // ! gives undefined favorited. Because the value of 'this' is being lost so how to fix this ? Also we've passed the method as a reference. -c1
      // $ The .bind() method binds the this keyword that the function uses to whatever we need it to be. For a method like favoriteProduct() it always needs to be bound to the class itself to be able to get the name instance property, how can this be done using the .bind() -c3
    } else {
      console.log("You must be signed in to favorite products!");
    }
  }
  /**
   * # Legend
   * # c1 => Undefined return from setTimeout due to reference passing and loosing this context as callbacks have implicit return
   * # c2 => Calling arrow function as it retains lexical context of this, removal of below written class method and stuffing the method to the constructor for accurate this context binding.
   * # c3 => Using .bind() method to bind the passed method reference to the setTimeout function with the 'this' context. Applied only for handleFavoriteProduct function.
   * # c4 => Overriding constructor with the properly bound method reference for facilitation of multi-function ease of reference to the overriden method.
   */

  favoriteProduct() {
    user.favorites.push(this.name);
    console.log(`${this.name} favorited!`);
  }
  /**
   * * Bind works great and it's always going to be bound correctly in that one method like the handlefavorite product however to use it in another method we got to bind again. How to fix having to bind the method multiple times. 
   * ~ This can be done as cor all references to the method bound properly with bind - by overriding the method in the constructor. This approach is very similar to the creation of arrow function in the constructor, benefit of this approach is we're leaving the class methods at the class body and are just bound to the correct context in the constructor. -c4
   * ? As recommended following the norm of defininf all methods at class body and all the properties in the constructor stays consistent with this approach, and constructor is where we bind those properties. -c4(c4 is recommeded)
   */
}

const pd1 = new SiteProduct('Coaster', 89.99)

// ? Refer the dom.js to exactly know how the following executes only when user clicks.

pd1.handleFavoriteProduct();

/**
 * ! Why can't we declare all the methods in our class as arrow functions to avoid any problems with 'this'?
 * $ Maybe in future syntax could be revised so that we can rewrite class methods as arrow functions and not needing a constructor method at all. That syntax is class fields proposal, it is future prospect of JS when it becomes the standard. Currently the best practice is to use explicit binding for maintaining simplicity in readability and appropriate context.
 */