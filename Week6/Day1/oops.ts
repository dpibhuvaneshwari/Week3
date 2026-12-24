// Creating a class
class Order {

    productName: string;
    orderId: string;
    price: number;

    // Parameterized constructor
    constructor(product: string, id: string, amount: number) {

        this.productName = product;
        this.orderId = id;
        this.price = amount;

        console.log(`New order created for ${this.productName}`);
    }

    // Method to place an order
    placeOrder() {
        console.log(`Successfully placed order for ${this.productName}`);
        console.log(`Order ID: ${this.orderId}`);
    }

    // Method to cancel an order
    cancelOrder() {
        console.log(`Order cancelled for ${this.productName}`);
    }
}

// Creating an object
const myOrder = new Order("Samsung Galaxy S25", "ORD456", 75000);

// Calling methods
myOrder.placeOrder();
myOrder.cancelOrder();
