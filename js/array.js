const numbers = [1, 21, 13, 4, 5];

console.log("---Original Array---");
console.log(numbers);

console.log("---Printing square of numbrer--");
const square=numbers.map(num=>num*num);
console.log(square);

console.log("---Filtering even numbers---");
const even=numbers.filter(num=>num%2===0);
console.log(even);

console.log("---Sorting the array---");
const sorted=numbers.sort((a,b)=>a-b);
console.log(sorted);

console.log("---Finding the sum of all numbers---");
const sum=numbers.reduce((sum,num)=>sum+num,0);
console.log(sum);

