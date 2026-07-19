// program using console.log and setTimeout

console.log(" A ");

setTimeout(() => {
  console.log(" B ");
}, 100);

console.log(" C ");

// the output is A -> C -> B

//______________________________________________________________

// mixing synchronous logs and setTimeout(0)

console.log(" 1 ");

setTimeout(() => {
  console.log(" 2 ");
}, 0);

console.log(" 3 ");

//______________________________________________________________

// how JavaScript executes line by line despite asynchronous behavior

function looping() {
  console.log(" Starting loop ");
  const start = Date.now();
  while (Date.now() - start < 2000) {

  }
  console.log(" loop finished ");
}

console.log("first: begins");

setTimeout(() => {
  console.log(" then: task executes ");
}, 500);

looping();

console.log(" last: ends ");

//______________________________________________________________

// async tasks are delayed until the call stack is empty.

console.log(" Stack: Starting Script ");

setTimeout(() => console.log(" Queue: Task 1 Done"), 0);
setTimeout(() => console.log(" Queue: Task 2 Done"), 0);
setTimeout(() => console.log(" Queue: Task 3 Done"), 0);

function levelThree() {
  console.log(" Stack: Inside Level 3");
}

function levelTwo() {
  console.log(" Stack: Inside Level 2");
  levelThree();
}

function levelOne() {
  console.log(" Stack: Inside Level 1");
  levelTwo();
}

levelOne();

console.log(" Stack: Script Ending");