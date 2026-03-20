// Method One
// Create Your Object Here

let objMethodOne = {
  property: 100,
};
console.log(objMethodOne.property); // "Method One"

// Method Two
// Create Your Object Here

let objMethodTwo = new Object();
objMethodTwo.property = 200;

console.log(objMethodTwo.property); // "Method Two"

// Method Three
// Create Your Object Here

let objMethodThree = Object.assign({ property: 300 });

console.log(objMethodThree.property); // "Method Three"

// Method Four
// Create Your Object Here

let objMethodFour = Object.create({});

objMethodFour.property = 400;

console.log(objMethodFour.property); // "Method Four"
