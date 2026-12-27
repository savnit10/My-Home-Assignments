/* Assignment Details:
Declare a global variable and shadow it inside a function using both `var` and `let` to see how they behave differently 
when printed.

Assignment Requirements:
1. Declare a const name as browserVersion (global)
2. Assign value as Chrome
3. Create a function by name getBrowserVersion
4. Create if condition inside function to check if browser is chrome, then
5. Declare a local variable (browserVersion) and print that variable inside function (outside block)
6. Call that function from the javascript */

//#1 using 'var'
/* const browserVersion = "chrome"

function getBrowserVersion(){

    if(browserVersion === "chrome"){
        var browserVersion = "firefox"
    }
    console.log(browserVersion)
}

getBrowserVersion() */

//var is function scoped. It will hoisted to the top of its function
//Only variable name is hoisted and not its value. so it will be intialized with undefined after hoisting until its value is evaluated.
//therefore  console.log(browserVersion) prints undefined as output



//#2 using 'let'
/* const browserVersion = "chrome"

function getBrowserVersion(){

    if(browserVersion === "chrome"){
        let browserVersion = "firefox"
    }
    console.log(browserVersion)
}

getBrowserVersion() */

//let is block scoped. 
//console.log uses the globally defined browserVersion to print
//let is hoisted too, but it will be in TDZ(Temporal Dead Zone) until its value is evaluated.
//output is chrome


//#3 using const
/* const browserVersion = "chrome"

function getBrowserVersion(){

    if(browserVersion === "chrome"){
        const browserVersion = "firefox"
    }
    console.log(browserVersion)
}

getBrowserVersion() */

//const is block scoped. 
//console.log uses the globally defined browserVersion to print
//const is hoisted too, but it will be in TDZ(Temporal Dead Zone) until its value is evaluated.
//output is chrome

