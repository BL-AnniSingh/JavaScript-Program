console.log("Start");

function blockingTask() {
    for (let i = 0; i < 10; i++) {} 
    console.log("Task Done");
}

blockingTask();

console.log("End");


//non blocking task
console.log("Start");

setTimeout(() => {
    console.log("Task Done");
}, 2000);

console.log("End");