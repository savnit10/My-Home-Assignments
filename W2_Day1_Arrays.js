/* Assignment Details:
Write JavaScript programs using different array methods instead of loops.

Assignment Requirements:
1 Use push() to add elements into an array
2 Use pop() to remove the last element
3 Use shift() to remove the first element
4 Use unshift() to add an element at the beginning
5 Use includes() to check whether an element exists
6 Use indexOf() to find the position of an element
7 Use join() to convert array into string
8 Use reverse() to reverse the array
9 Use sort() to sort the array */

let arr1 = [5, 10, 15, 20, 25, 30, 35, 40]
let arr2 = []

//1. Use push() to add elements into an array
 
function pushFunction(){
    
    arr1.push(45, 50)
    console.log(arr1)
}
pushFunction() 

/* //output for 1: [
   5, 10, 15, 20, 25,
  30, 35, 40, 45, 50
] */

//2. Use pop() to remove the last element

 function popFunction(){
  
    arr1.pop()
    console.log(arr1)

    arr2.pop()
    console.log(arr2)  // Prints the empty array itself

    arr2.pop()
    console.log(arr2.pop()) // Prints the return value of pop method. 
   
    //pop() returns undefined when the array is empty, but the array itself remains an empty array []. 
    // It doesn't modify original array when it's empty.
} 
popFunction()

/* //output for 2: [
   5, 10, 15, 20,
  25, 30, 35, 40, 45
]
[]
undefined*/

//3. Use shift() to remove the first element

let arr3 = [2, 4, 6, "apple", "mango"]
let arr4 = []
 
function shiftFunction(){

    arr3.shift()
    console.log(arr3)

    arr4.shift()
    console.log(arr4) //prints empty array itself -[]

    arr4.shift()
    console.log(arr4.shift())  //returns undefined

}
shiftFunction() 

/*output: [ 4, 6, 'apple', 'mango' ]
[]
undefined */

//4. Use unshift() to add an element at the beginning

function unshiftFunction(){
    
    arr3.unshift(2)
    arr4.unshift(null)
    console.log(arr3)
    console.log(arr4)
    arr4.shift()
    console.log(arr4) 
}  
unshiftFunction()

/* output:[ 2, 4, 6, 'apple', 'mango' ]
[ null ]
[] */

//rest of the functions

function arrayFunctions(){

    let arr5 = [2, "apple", "mango"]

    //5. Use includes() to check whether an element exists
    
    console.log(arr5.includes(2))
    console.log(arr5.includes("apple"))
    console.log(arr5.includes("Apple"))
    console.log(arr5.includes(""))
    console.log(arr5.includes(null))

    //6. Use indexOf() to find the position of an element

    console.log(arr5.indexOf("apple"))
    console.log(arr5.indexOf("mango"))
    console.log(arr5.indexOf("orange"))

    //7. Use join() to convert array into string

    console.log(arr5.join("|"))
    console.log(arr5.join(" "))
    console.log(arr5.join('\n'))

    //8. Use reverse() to reverse the array

    let arr6 = [2, 4, 6, "Apple", "apple", 102]

    console.log(arr6.reverse())

    //9. Use sort() to sort the array

    console.log(arr6.sort())
}
arrayFunctions()

/*output:

true
true
false
false
false

1
2
-1

2|apple|mango
2 apple mango
2
apple
mango

[ 102, 'apple', 'Apple', 6, 4, 2 ]

[ 102, 2, 4, 6, 'Apple', 'apple' ]

*/

function sliceMethod(){

    let arr7 = ['A', 'B', 'C', '1', '2', '3']
    console.log(arr7.slice(3, 5))
    console.log(arr7.slice(3))
    console.log(arr7.slice(0, 4))             //JavaScript counts negative positions from the end -[+veindex] 0, 1, 2, 3  [-ve] -> -1, -2, -3 -4 from end 
    console.log(arr7.slice(-1, 4))              //Starts at index 4, ends before index 4
    console.log(arr7.slice(0))                  //Copies from beginning to end
    console.log(arr7.slice(-2))                 //Starts at second-last element, till end of array ->  at -2=2 till end is 3 when end index is not given
    console.log(arr7.slice(null, 4))            //null converts to index 0; end 4 excluded
    let arr8 = arr7.slice(3, 6)    
    console.log(arr8)
}
sliceMethod()

/*output:
[ '1', '2' ]
[ '1', '2', '3' ]
[ 'A', 'B', 'C', '1' ]
[]
[ 'A', 'B', 'C', '1', '2', '3' ]
[ '2', '3' ]
[ 'A', 'B', 'C', '1' ]
[ '1', '2', '3' ]*/

function spliceMethod(){

    let arr9 = ['A', 'B', 'C', '1', '2', '3']
    console.log(arr9.splice(3, 2, 'D', 1, 2))  //returns the deleted number of elements as an array. [1, 2] started at index 3, delete 2 elements, add given elements from position 3
    console.log(arr9)
}
spliceMethod()

/* Output: [ '1', '2' ]
[
  'A', 'B', 'C', 'D',
  1,   2,   '3'
] */



/* - push() modifies the original array.
- Variables declared outside a function retain their modified state between every function call.
- Variables declared inside a function are recreated on each call (assuming local declarations). */
