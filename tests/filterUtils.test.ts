import { applyFilters, getUniqueValues } from "../src/utils/filterUtils";
import { mergeData } from "../src/utils/dataUtils";
import { ValidationError } from "../src/errors";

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

    expect(result.length).toBeGreaterThan(0);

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

    expect(result.length).toBeGreaterThanOrEqual(0);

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

  // 🔥 NEW TESTS (IMPORTANT)

  it("should throw error when data is undefined", () => {
    expect(() =>
      applyFilters(null as any, {
        category: "All",
        region: "All",
        paymentMethod: "All",
        month: "All"
      })
    ).toThrow("Data is undefined");
  });

  it("should throw error when filters are undefined", () => {
    expect(() =>
      applyFilters(merged, null as any)
    ).toThrow("Filters are undefined");
  });

  it("should handle empty data gracefully", () => {
    const result = applyFilters([], {
      category: "All",
      region: "All",
      paymentMethod: "All",
      month: "All"
    });

    expect(result).toEqual([]);
  });

  it("should return ['All'] for empty unique values", () => {
    const values = getUniqueValues([], "category");

    expect(values).toEqual(["All"]);
  });

  it("should throw ValidationError for undefined data in getUniqueValues", () => {
    expect(() =>
      getUniqueValues(null as any, "category")
    ).toThrow(ValidationError);
  });

});