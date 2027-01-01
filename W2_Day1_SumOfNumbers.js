/* Assignment Details:
Write a JavaScript program to find the total sum of all numbers present in an array.

Assignment Requirements:
1. Create an array with numeric values
2. Declare a variable to store the sum
3. Use a loop to iterate through the array
4. Add each element to the sum variable
5. Print the final sum */

function totalSumOfNumbers(){

    let arr1 = [10, 20, 30, 40, 50]
    let sum = 0;

    for(let i=0; i<arr1.length; i++){
        sum = sum + arr1[i]
        console.log(sum)
    }
    //console.log("Total Sum of array elements is:", sum)
    console.log(`Total Sum of array elements is: ${sum}`)

}
totalSumOfNumbers()

/* 10
30
60
100
150
Total Sum of array elements is: 150 */
