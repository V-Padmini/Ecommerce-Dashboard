import { applyFilters, getUniqueValues } from "../src/utils/filterUtils";
import { mergeData } from "../src/utils/dataUtils";

import orders from "../src/data/orders.json";
import products from "../src/data/products.json";
import customers from "../src/data/customers.json";

describe("filterUtils Advanced Tests", () => {

  const merged = mergeData(orders, products, customers);

  it("should return all data when filters are 'All'", () => {
    const result = applyFilters(merged, {
      category: "All",
      region: "All",
      paymentMethod: "All",
      month: "All"
    });

    expect(result.length).toBe(merged.length);
  });

  it("should filter by category only", () => {
    const result = applyFilters(merged, {
      category: "Electronics",
      region: "All",
      paymentMethod: "All",
      month: "All"
    });

    result.forEach(item => {
      expect(item.category).toBe("Electronics");
    });
  });

  it("should filter by multiple fields correctly", () => {
    const result = applyFilters(merged, {
      category: "Electronics",
      region: "North",
      paymentMethod: "UPI",
      month: "Jan"
    });

    result.forEach(item => {
      expect(item.category).toBe("Electronics");
      expect(item.region).toBe("North");
      expect(item.paymentMethod).toBe("UPI");
      expect(item.month).toBe("Jan");
    });
  });

  it("should return empty array when no match", () => {
    const result = applyFilters(merged, {
      category: "InvalidCategory",
      region: "All",
      paymentMethod: "All",
      month: "All"
    });

    expect(result.length).toBe(0);
  });

  it("should return unique values with 'All' prefix", () => {
    const values = getUniqueValues(merged, "category");

    expect(values[0]).toBe("All");

    const unique = new Set(values);
    expect(unique.size).toBe(values.length);
  });

});