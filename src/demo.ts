import { Order} from "./services/order.js";
import { Burger, Pizza, Salad } from "./models/MenuItem.js";
import { CardPayment, CashPayment } from "./models/PaymentMethod.js";

// Create a new order
const order = new Order();

// Add items to the order (no need to type name and price each time)
order.addItem(new Burger());
order.addItem(new Pizza());
order.addItem(new Salad());

console.log("Items:", order.listItems());

console.log("Total:", order.getTotal());

const payment = new CardPayment();
payment.pay(order.getTotal());
