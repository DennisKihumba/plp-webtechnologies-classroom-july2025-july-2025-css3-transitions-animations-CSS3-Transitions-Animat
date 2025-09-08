// Week 7 Assignment – JavaScript Demonstrations

// 1. Triggering Keyframe Animation
const animateBox = document.getElementById("animateBox");
const startButton = document.getElementById("startAnimation");

startButton.addEventListener("click", function () {
  // Toggle the animation by adding/removing the class
  animateBox.classList.toggle("bouncing");
});

// 2. Function with Parameters and Return Value
function addNumbers(a, b) {
  // Demonstrating function scope:
  // 'result' is only accessible inside this function
  let result = a + b;
  return result; // Returning value to the caller
}

// 3. Event Listener Demonstrating Function Use
const calcButton = document.getElementById("calcButton");
const calcResult = document.getElementById("calcResult");

calcButton.addEventListener("click", function () {
  let x = 7;
  let y = 3;
  // Call function with parameters
  let sum = addNumbers(x, y);
  calcResult.textContent = `The sum of ${x} and ${y} is: ${sum}`;
});
