export interface Product {
  description: string;
  price: number;
}

const phone: Product = {
  description: "Samsung Galaxy S10",
  price: 800,
};

const tablet: Product = {
  description: "iPad Pro",
  price: 1000,
};

const shoppingCart = [phone, tablet];
const tax = 0.28;

interface TaxCalculationOptions {
  products: Product[];
  tax: number;
}

export function taxCalculation({
  tax,
  products,
}: TaxCalculationOptions): [number, number]   {
  let total = 0;

  products.forEach(({ price }) => {
    total += price;
  });

  return [total, total * tax];
}

const [total, totalTax] = taxCalculation({ tax, products: shoppingCart });

// console.log(`Total: ${total}`);
// console.log(`Tax: ${totalTax.toFixed(2)}`);
