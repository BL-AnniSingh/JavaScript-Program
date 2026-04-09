
function add(a, b) {
    return a + b;
}

function sub(a, b) {
    return a - b;
}

function mul(a, b) {
    return a * b;
}


function calc(a, b, callback) {
    return callback(a, b);
}


console.log(calc(10, 20, add)); // 30
console.log(calc(10, 20, sub)); // -10
console.log(calc(10, 20, mul)); // 200