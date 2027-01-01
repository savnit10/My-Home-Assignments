/* Assignment Details:
Create a JavaScript function that accepts a string, reverses it, and checks if the reversed string is a palindrome, then test your function 
with various strings and print the results.

Assignment Requirements:
Write a function to reverse the string.
1. Convert the input into characters
2. Loop them in reverse direction
3. Concatenate the string
4. Print the new string
Write a function to check the given string is a palindrome
[If the given string and reverse string are the same, it is a palindrome]
1. Check if the reverse string and original string are the same
2. Return true if same, else the false.
 */




function isPalindrome(string) {
    let array = string.split('')
    let rev = ""
    for (let i = array.length - 1; i >= 0; i--) {
        rev = rev + array[i]
    }
    console.log("Original string is:", string)
    console.log("Reversed string is:", rev)
    if (string === rev) {
        console.log("It is a Palindrome!")
        return true
    }
    else{
        console.log("It is not a Palindrome")
        return false
    }
}
isPalindrome("Wow")
isPalindrome("wow")
isPalindrome("madam")
isPalindrome("racecar")
isPalindrome("level")
isPalindrome("teastleaf")