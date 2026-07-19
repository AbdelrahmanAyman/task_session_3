// "Hello" and "World"

console.log("Hello");

setTimeout(() => {
    console.log("World");
}, 2000);

//___________________________________________________________

// prints numbers from 1 to 5

function printNumbers() {
    for (let i = 1; i <= 5; i++) {
        setTimeout(() => {
            console.log(`Number: ${i}`);
        }, i * 1000);
    }
}

printNumbers();

//___________________________________________________________

// "Loading..." and "Done"

console.log("Loading...");

setTimeout(() => {
    console.log("Done");
}, 3000);

//___________________________________________________________

// delayed message system

function DelayedMessage(message, delayInSeconds) {
    console.log(`[System]: (message will deliver in ${delayInSeconds} s)`);
    
    setTimeout(() => {
        console.log(`\n[New Notification]: "${message}"`);
    }, delayInSeconds * 1000);
}

DelayedMessage("Hey! Sorry for the late reply.", 6); 
DelayedMessage("Your food delivery has arrived!", 7);