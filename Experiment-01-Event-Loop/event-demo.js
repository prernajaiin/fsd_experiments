const EventEmitter = require('events');

const event = new EventEmitter();

// Register an event listener
event.on('greet', () => {
    console.log('Hello! Event received.');
});

console.log('1. Program Started');

// Synchronous operation
console.log('2. Synchronous Code');

// Timer callback
setTimeout(() => {
    console.log('4. Timer Callback');
}, 0);

// Promise callback
Promise.resolve().then(() => {
    console.log('3. Promise Callback');
});

// Emit custom event
event.emit('greet');

console.log('5. Program Ended');