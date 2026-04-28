// Aiden Brenanan
// 4/2
// Convert Traditional Functions to Arrow Functions

// TODO 1: Rewrite each traditional function as an arrow function
// TODO 2: Then call each function and make sure the function works!

// Converts kilometers to miles
// Traditional function

// function convertToMiles(kilometers) {
//   return kilometers * 0.621371;
// }

const convertToArrow = (kilometer) => {
  return kilometer * 0.621371;
};

console.log(convertToArrow(10));
// Calculates perimeter of a rectangle
// Traditional function
// function calcRectPerimeter(length, width) {
//   return 2 * (length + width);
// }

const calcArrowPerimeter = (length, width) => {
  return 2 * (length + width);
};

console.log(calcArrowPerimeter(10, 15));
// Builds a product description using a template string
// Traditional function
// function describeProduct(name, price) {
//   return `The ${name} costs $${price.toFixed(2)}.`;
// }

const describeArrow = (name, price) => {
  return `The ${name} costs $${price.toFixed(2)}`;
};

console.log(describeArrow(Product1, $20));
// Display user profile
// Traditional function
// function showUserProfile(name, age, city) {
//   return `${name} is ${age} years old and lives in ${city}.`;
// }



// TODO 3: REWRITE YOUR FUNCTIONS AS ARROW FUNCTIONS BELOW THIS LINE






// TODO 4: Use console.log() to display each function's output





















