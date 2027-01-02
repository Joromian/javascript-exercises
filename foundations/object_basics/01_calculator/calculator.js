const add = function(a, b) {
	return a + b;
};

const subtract = function(a , b) {
	return a - b;
};

const sum = function(arr) {
	return arr.reduce((sum , current) => sum + current, 0);
  
};

const multiply = function(mArr) {
  return mArr.reduce((total, current) => total * current, 1);
};

const power = function(a, b) {
	let power = 1; 
  for (let i = 0; i < b; i++) {
    power *= a;
  }
  return power;
};

const factorial = function(num) {
	let factorial = 1;
  for (let j = 1; j<=num; j++) {
    factorial *= j;
  }
  return factorial;
};

// Do not edit below this line
module.exports = {
  add,
  subtract,
  sum,
  multiply,
  power,
  factorial
};
