import { Product, taxCalculation } from "./06-function-destructuring";

const shoppingCart: Product[] = [
  {
    description: "iPhone 12",
    price: 1000,
  },
  {
    description: "Macbook Pro",
    price: 2000,
  },
  {
    description: "iPad Pro",
    price: 800,
  },
];

const [total, totaTax] = taxCalculation({ tax: 0.28, products: shoppingCart });

console.log("Total: ", total);
console.log("Total Tax: ", totaTax.toFixed(2));
