let name = "Anni singh";  // global variable

function showName() {
    console.log(name);
}

showName();        
console.log(name); 

//Function scope
function test() {
    let msg = "Iam learning js"; // local variable
    console.log(msg); // works
}

test();
// console.log(msg); 


//block scope
if (true) {
    let a = 10;
    const b = 20;
    console.log(a, b); //  here it is wroking 
}

// console.log(a);
// console.log(b);