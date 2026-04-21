import type { Order, Product, Customer, MergedData } from "../types";

const isValid = <T>(v: T | null | undefined): v is T =>
  v !== null && v !== undefined;

const findById = <T>(
  arr: T[],
  key: keyof T,
  value: number
): T | undefined => arr.find(item => item[key] === value);

export const mergeData = (
  orders: Order[],
  products: Product[],
  customers: Customer[]
): MergedData[] => {

  const transform = (order: Order): MergedData | null => {

    const product = findById(products, "productId", order.productId);
    const customer = findById(customers, "customerId", order.customerId);

    // ✅ FIX
    if (!product || !customer) return null;

    return {
      orderId: order.orderId,
      customerName: customer.name,
      category: product.category,
      price: product.price,
      region: customer.region,
      paymentMethod: order.paymentMethod,
      month: order.month
    };
  };

  return orders.map(transform).filter(isValid);
};