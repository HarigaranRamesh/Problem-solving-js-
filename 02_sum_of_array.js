/*
Question: Return the sum of all numbers in the array.

Examples:
  sumArray([1, 2, 3])  // 6
  sumArray([])         // 0
*/
function sumArray(numbers) {
   let sum=0;
   for(let i=0;i< numbers.length;i++){
    sum+=numbers[i]
   }
    return sum;
}
console.log(sumArray([10,20,30,40]));

