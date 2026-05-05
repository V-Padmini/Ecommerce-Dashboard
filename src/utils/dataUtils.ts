import type { Order, Product, Customer, MergedData } from "../types";
import { DataError } from "../errors";
import { handleError } from "./errorUtils";
import { logger } from "../services/logger";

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

  try {
    if (!orders || !products || !customers) {
      throw new DataError("Input data is undefined");
    }

    if (orders.length === 0) {
      throw new DataError("Orders data is empty");
    }

    const transform = (order: Order): MergedData | null => {
      const product = findById(products, "productId", order.productId);
      const customer = findById(customers, "customerId", order.customerId);

      if (!product) {
        logger.warn(`Skipping order ${order.orderId}: Product not found (${order.productId})`);
        return null;
      }

      if (!customer) {
        logger.warn(`Skipping order ${order.orderId}: Customer not found (${order.customerId})`);
        return null;
      }

      if (typeof product.price !== "number") {
        logger.warn(`Invalid price for product ${product.productId}`);
        return null;
      }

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

    const result = orders.map(transform).filter(isValid);

    if (result.length === 0) {
      throw new DataError("No valid merged data produced");
    }

    return result;

  } catch (err) {
    throw handleError(err);
  }
};