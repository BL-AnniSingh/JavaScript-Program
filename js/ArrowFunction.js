//  No params, no return
const greet = () => {
    console.log("I am learning javascript");
};



// Params, no return
const greetUser = (name) => {
    console.log("Hello " + name);
};

//  No params, return
const getNumber = () => {
    return 100;
};

// Params, return
const multiply = (a, b) => a * b;




greet();


greetUser("Anni singh");


let num = getNumber();
console.log("Returned number:", num);


let result = multiply(5, 3);
console.log("Multiplication result:", result);