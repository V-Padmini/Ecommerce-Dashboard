import { mergeData } from "../src/utils/dataUtils";
import { DataError } from "../src/errors";

import orders from "../src/data/orders.json";
import products from "../src/data/products.json";
import customers from "../src/data/customers.json";

describe("dataUtils Advanced Tests", () => {

  it("should merge valid records correctly", () => {
    const result = mergeData(orders, products, customers);

    expect(result.length).toBeGreaterThan(0);
    expect(result.length).toBeLessThanOrEqual(orders.length);

    result.forEach(item => {
      expect(item).toHaveProperty("orderId");
      expect(item).toHaveProperty("customerName");
      expect(item).toHaveProperty("category");
      expect(item).toHaveProperty("price");
      expect(item).toHaveProperty("region");
      expect(item).toHaveProperty("paymentMethod");
      expect(item).toHaveProperty("month");
    });
  });

  it("should skip invalid product/customer references", () => {
    const badOrders = [
      ...orders,
      { orderId: 999, productId: 999, customerId: 999, paymentMethod: "UPI", month: "Jan" }
    ];

    const result = mergeData(badOrders as any, products, customers);

    expect(result.length).toBeLessThanOrEqual(orders.length);
  });

  it("should not return null or undefined records", () => {
    const result = mergeData(orders, products, customers);

    result.forEach(item => {
      expect(item).toBeDefined();
      expect(item).not.toBeNull();
    });
  });

  it("should correctly map product price into merged data", () => {
    const result = mergeData(orders, products, customers);

    const sample = result[0];

    expect(sample.price).toBeGreaterThan(0);
  });

  // 🔥 NEW TESTS (IMPORTANT)

  it("should throw error when orders are empty", () => {
    expect(() => mergeData([], products, customers))
      .toThrow("Orders data is empty");
  });

  it("should throw DataError when inputs are undefined", () => {
    expect(() =>
      mergeData(null as any, products, customers)
    ).toThrow(DataError);
  });

  it("should throw error when all records are invalid", () => {
    const invalidOrders = [
      { orderId: 1, productId: 999, customerId: 999, paymentMethod: "UPI", month: "Jan" }
    ];

    expect(() =>
      mergeData(invalidOrders as any, products, customers)
    ).toThrow("No valid merged data produced");
  });

});