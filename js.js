// 1. check even or odd
function checkEvenOrOdd(number) {
    if (number % 2 === 0) {
        return `${number} is even.`;
    } else {
        return `${number} is odd.`;
    }
}
console.log(checkEvenOrOdd(1));

// 2. print number 1-10
for (let i = 1; i <= 10; i++) {
   console.log(i);
}
 // 3. find largest of 3 numbers
 function findLargest (num1,num2, num3) {
    return Math.max(num1, num2, num3);
 }
 console.log(` The largest number is: ${findLargest(4,7,2)}`);
  
// 4. Simple calculator Function
function simplecalculator (num1,num2,operator){
    let result;
    switch(operator){
        case '+':
            result = num1 +num2;
            break;
        case '-':
            result = num1 - num2;
            break;
        case '*':
            result = num1 * num2;
            break;
        case '/':
            if (num2 !==0){
                result = num1 /num2;
            } else {
                return 'Error: Division by zero';
            }
            break;
        default:
            return 'Invalid operator';    
    }
    return result;
} 
console.log(`calculation result: ${simplecalculator(5,2,'/')}`)