/* Assignment Details:
Write a JavaScript function named `isOddOrEven` that takes an integer as input and returns `Odd` if the number is odd and
 `"Even"` if the number is even.

Assignment Requirements:
1. Create a function named `isOddOrEven` that takes a number as a parameter
2. Declare and initialize the variable
3. Use a conditional statement to check if the number is divisible by 2
4. Call the function and print the result */

//#1
/* function isOddOrEven(num)
{
    if (num%2 === 0)
    {
        console.log("Given number:", num , "is even")
    }
    else
    {
        console.log("Given number:", num , "is odd")
    }

}
isOddOrEven(5)
isOddOrEven(40)
isOddOrEven(0)
isOddOrEven(-20)
isOddOrEven(-15) */


/* #2
Assignment Details:
Create a JavaScript function that determines if a number is positive, negative, or zero and returns a corresponding string
 indicating the type.

Assignment Requirements:
1. Create a function named that takes a number as a parameter.
2. Declare and initialize the variable.
3. Use a conditional statement to check if the number is greater than 0, to check if the number is less than 0, and to handle the case when the number is zero.
4. Return the corresponding string value for each case.
5. Call the function and print the result. */


/* function isNumber(num)
{
    if (num > 0){
        console.log("Given number is Positive")
    }
    else if(num < 0){
        console.log("Given number is Negative")
    }
    else 
        console.log("Number is Neutral/Zero") 
}

isNumber(100)
isNumber(-100)
isNumber(0)
isNumber(0.5) */



/* #3
Assignment Details:
Create and call two JavaScript functions: `launchBrowser` with `if-else` for browser launch messages, and `runTests` with
 `switch` for test type messages.

Assignment Requirements:
Create two functions : launchBrowser, runTests where,
a) launchBrowser need to take input as browserName (string) and do not return any
- use if-else (chrome or otherwise)
- Print the value
b) runTests need to take input as testType (string) and do not return any
- use switch case (smoke, sanity, regression, default (smoke))
- Print the values
Call that function from the javascript */



/* function launchBrowser(browserName){
    
    if (browserName == "chrome")
    {
        console.log("Launching chrome browser")
    }
    else
        console.log("Launching edge or Firefox browser")
}

launchBrowser("chrome")
launchBrowser("Edge")
launchBrowser("Firefox")
launchBrowser("CHROME")
launchBrowser("Chrome") */


function runTests(testType){
   switch(testType){
        case "Smoke" : console.log("Running smoke suite")
                        break;
        case "Regression": console.log("Running regression suite")
                        break;
        default : console.log("Exploratory testing")
                    break;
   }
}
runTests("Smoke")
runTests("Regression")
runTests("Functional")
runTests(" ")