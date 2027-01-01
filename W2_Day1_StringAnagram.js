/* Assignment Details:
Given a string s consisting of words and spaces, return the length of the last word in the string.
Example 1:
Input: s = "Hello World"
Output: 5
Explanation: The last word is "World" with length 5.
Example 2:
Input: s = " fly me to the moon "
Output: 4
Explanation: The last word is "moon" with length 4.
Example 3:
Write a function to check if two strings are anagrams.
Input: isAnagram('listen', 'silent')
Output: true
Input: isAnagram('hello', 'world')
Output: false
Explanation: An anagram is when you mix up the letters of a word to make a new one, using all the letters.

Assignment Requirements:
Example:1
1. Split the string into an array of words.
2. Find the last word in the array.
3. Calculate the length of this word.
Example:2
1. Trim the String
2. Split the String into Words
3. Identify the Last Word
4. Calculate the Length of the Last Word
5. Return the length
Example:3
1. Remove spaces and convert all letters to the same case
2. Sort the Characters
3. Compare Sorted Strings
4. Return the Result */


//Example 1: Given a string s consisting of words and spaces, return the length of the last word in the string.

let s = "Hello World"
let arr = s.split(" ")
console.log(arr)
console.log("The length of the last word is:", arr[1].length) 

function findStringLength(arr){

let arr1 = arr.trim().split(" ")
//let arr1 = arr.trim().split(/\s+/)
console.log(arr1)
    for(let i=arr1.length-1; i>=0; i--){
    
        console.log("The length of the last word is:", arr1[i].length)
        break
    }
}
findStringLength("Hello World")
findStringLength(" fly me to the moon ") 

/* Write a function to check if two strings are anagrams.
Input: isAnagram('listen', 'silent')
Output: true
Input: isAnagram('hello', 'world')
Output: false
Explanation: An anagram is when you mix up the letters of a word to make a new one, using all the letters. */

function isAnagram(s1, s2) {
    let str1 = s1.trim().split('')
    let str2 = s2.trim().split('')
    console.log(str1)
    console.log(str2)
    str1.sort()
    str2.sort()
    console.log(str1)
    console.log(str2)
    if (str1.length !== str2.length) {
        console.log("Not an anagram")
        return false
    }
    for (let i = 0; i < str1.length; i++) {
        if (str1[i] !== str2[i]) {
            console.log("Not an anagram")
            return false
        }
    }
    console.log("It's an anagram")
    return true
}
isAnagram('listen', 'silent')
isAnagram('listen', 'silent')
isAnagram('Listen', 'silent')   //convert to lowercase before trim() and split() using toLowerCase() - strings method
isAnagram('now', 'won')
isAnagram('tub', 'but')
isAnagram('potato', 'tomato')
isAnagram('hello', 'world')



/* SAME PROGRAM CONVERTED TO LOWERCASE BEFORE TRIM AND SORT 
function anagram(s1, s2) {

    let ss1 = s1.toLowerCase().trim().split('').sort()
    let ss2 = s2.toLowerCase().trim().split('').sort()
    console.log(`array1 = ${ss1} and array2 = ${ss2}`)
    if (ss1.length !== ss2.length) {
        console.log("Not an anagram")
        return false
    }

    for (let i = 0; i < ss1.length; i++) {
        if (ss1[i] !== ss2[i]) {
            console.log("Not an anagram")
            return false
        }
    }
    console.log("It's an anagram")
    return true



}
anagram('listen', 'silent')
anagram('Listen', 'silent')
anagram('now', 'won')
anagram('tub', 'but')
anagram('potato', 'tomato')
anagram('hello', 'world')*/