// 1. sum function - add 0 to n
function sum(n) {
  // Check if it's a number without using Number.isInteger or regex
  if (typeof n!== 'number' || n % 1!== 0) {
    return "The value passed is not a number";
  }

  let total = 0;
  for (let i = 0; i <= n; i++) {
    total += i;
  }
  return total;
}

// Test: sum(5) → 0+1+2+3+4+5 = 15

// 2. factorial function
function factorial(num) {
  let result = 1;
  for (let i = num; i > 1; i--) {
    result *= i;
  }
  console.log(result); // prints 4*3*2*1 = 24 for factorial(4)
}

// Test: factorial(4)

// 3. funkyMath function
function funkyMath(a, b, c, d) {
  if (arguments.length === 2) {
    return b - a; // subtract first from second
  } else if (arguments.length === 3) {
    return a + b + c; // add all 3
  } else if (arguments.length === 4) {
    return (a + b) / (c + d); // (1+2)/(3+5) = 3/8 = 0.375
  }
}

// Test: funkyMath(8,2,3,5) → 10/8 = 1.25

// 4. Loop to get odd numbers + sort smallest to biggest
let arr = [1, 2, 33, 45, 6, 44];
let oddNumbers = [];

for (let i = 0; i < arr.length; i++) {
  if (arr[i] % 2!== 0) { // odd if remainder!= 0
    oddNumbers.push(arr[i]);
  }
}

// Sort smallest to biggest
oddNumbers.sort((x, y) => x - y);
console.log(oddNumbers); // [1, 33, 45]

// 5. Object 'me'
let me = {
  firstName: "Anela",
  lastName: "Nqenqa",
  age: 20,
  favouriteColour: "Pink",
  dreamCar: "MINI COOPER"
};

// 6. Add new property 'favouriteFood'
me.favouriteFood = "Pizza";

// 7. Delete age property
delete me.age;

console.log(me);