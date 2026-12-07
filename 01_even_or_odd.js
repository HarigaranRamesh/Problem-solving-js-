/*
Question: Return "Even" if the given integer is even, otherwise return "Odd".

Examples:
  evenOrOdd(4)  // "Even"
  evenOrOdd(7)  // "Odd"
*/
function evenOrOdd(number) {
  if (number%2==0) {
     return "Even"
} else {
     return "Odd"
}
}
console.log(evenOrOdd(4)); 
console.log(evenOrOdd(7));  
console.log(evenOrOdd(10));