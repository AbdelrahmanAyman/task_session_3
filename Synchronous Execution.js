// three messages in order

console.log("Start");
console.log("Middle");
console.log("End");

// __________________________________________________________

//function calls another function

function secondFunction() {
    console.log(" 2 ");
}

function firstFunction() {
    console.log(" 1 ");
    secondFunction();
    console.log(" 3 ");
}

firstFunction();

//___________________________________________________________

//two or more calculations sequentially

let total = 10;
console.log(`Initial value: ${total}`);

total = total + 5;
console.log(`After adding 5: ${total}`);

total = total * 2;
console.log(`After multiplying by 2: ${total}`);

total = total - 10;
console.log(`Final Result after subtracting 10: ${total}`);

//___________________________________________________________

// function flow

function calculateTax(price) {
    const taxRate = 0.12;
    console.log(`Calculating tax for ${price}`);
    return price + (price * taxRate);
}

function applyDiscount(taxedPrice) {
    const discount = 5;
    console.log(`Applying ${discount} discount to ${taxedPrice}`);
    return taxedPrice - discount;
}

function formatTotal(finalPrice) {
    return finalPrice.toFixed(2);
}

const initialPrice = 100;

const priceWithTax = calculateTax(initialPrice);
const priceWithDiscount = applyDiscount(priceWithTax);
const checkoutString = formatTotal(priceWithDiscount);

console.log(`Final amount: ${checkoutString}`);