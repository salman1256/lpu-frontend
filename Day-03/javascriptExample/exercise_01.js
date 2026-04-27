//Exercise-01
const order = {
    orderId: 5001,
    customer: {
        name: "Sam",
        email: "sam@gmail.com"
    },
    items: [
        { product: "Laptop", price: 80000 },
        { product: "Mouse", price: 500 }
    ],
    shipping: {
        city: "Delhi",
        deliveryDays: 3
    }
};
// Task 1: Extract Using Destructuring
// Extract the following:
// orderId
// customer name
// customer email
// city
// First product name
// First product price
const {
    orderId,
    customer: { name, email },
    items: [p1,p2],
    shipping: { city }
} = order;
 const { product, price } = p1;
// const { product, price } = p2;

console.log(`Order ID: ${orderId}`);
console.log(`Customer: ${name} (${email})`);
console.log(`City: ${city}`);
console.log(`First Product: ${p1.product} - ${p1.price}`);
 console.log(`Second Product: ${p2.product} - ${p2.price}`);