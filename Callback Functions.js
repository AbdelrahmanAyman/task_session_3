// greeting with callback
function greetUser(name, callback) {
  console.log(`Hello, ${name}! \nWelcome to the application.`);
  callback();
}

function Greeting() {
  console.log("Initialization complete. \nRedirecting to Home_Page");
}
greetUser("Amr", Greeting);

//______________________________________________________________

// calculator function

function calculate(num1, num2, operation) {
  return operation(num1, num2);
}

const add = (a, b) => a + b;
const sub = (a, b) => a - b;
const multiply = (a, b) => a * b;

console.log("Addition =", calculate(5, 3, add));
console.log("Subtraction =", calculate(10, 4, sub));
console.log("Multiplication =", calculate(6, 7, multiply));

//______________________________________________________________

// simulates loading data

function loadData(userId, callback) {
  console.log(`Fetching data for User ID: ${userId}`);

  setTimeout(() => {
    const Data = { id: userId, username: "Amr", role: "Admin" };
    console.log("Data retrieved from server successfully.");

    callback(Data);
  }, 2000);
}

loadData(101, (user) => {
  console.log(`User Loaded: ${user.username} (${user.role})`);
});

//______________________________________________________________

// authentication flow

function loginUser(username, password, successCallback, failureCallback) {
  console.log(`Attempting login for: ${username}`);

  setTimeout(() => {
    if (password === "12345") {
      successCallback(username);
    } else {
      failureCallback("Invalid password.");
    }
  }, 1500);
}

function Success(user) {
  console.log(`Welcome back, ${user}!`);
  loading_Dashboard(user);
}

function loading_Dashboard(user) {
  console.log(`Loading dashboard settings for ${user}`);
}

function Failure(error) {
  console.error(`Authentication Failed: ${error}`);
}

loginUser("Amr", "12345", Success, Failure);
