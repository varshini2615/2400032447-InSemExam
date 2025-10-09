function greet(name, callback) {
    console.log(`Hello, ${name}!`);
    callback();
}

greet("Alice", () => console.log("Greeting complete!"));

function delayedMessage(message, delay, callback) {
    setTimeout(() => {
        console.log(message);
        callback();
    }, delay);
}

delayedMessage("Message 1 after 1 second", 1000, () => {
    delayedMessage("Message 2 after 2 seconds", 2000, () => {
        delayedMessage("Message 3 after 0.5 seconds", 500, () => {
            console.log("All messages delivered.");
        });
    });
});

function step1(callback) {
    setTimeout(() => {
        console.log("Step 1 complete");
        callback();
    }, 1000);
}

function step2(callback) {
    setTimeout(() => {
        console.log("Step 2 complete");
        callback();
    }, 1000);
}

function step3(callback) {
    setTimeout(() => {
        console.log("Step 3 complete");
        callback();
    }, 1000);
}

step1(() => {
    step2(() => {
        step3(() => {
            cconsole.log("All steps finished.");
        });
    });
