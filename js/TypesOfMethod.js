//method with no parameter and no return type
function greet() {
    console.log("Hello, welcome!");
}

greet(); // calling the function


//method with parameter and no return type
function greetUser(name) {
    console.log("Hello, " + name + "!");
}

greetUser("Anni singh!");



//method with no parameter but return types
function getCurrentYear() {
    return new Date().getFullYear();
}

let year = getCurrentYear();
console.log(year);


//method with parameter and return types
function add(a, b) {
    return a + b;
}

let result = add(5, 3);
console.log(result);