function fun1() {
    console.log("fun1 started");
    console.log("fun1 completed");
}

function fun2() {
    console.log("fun2 started");
    console.log("fun2 completed");
}

function fun3() {
    console.log("fun3 started");
    console.log("fun3 completed");
}


fun1();
setTimeout(fun2, 2000); // runs after 2 seconds (non-blocking)
fun3();