import { groupBy, generateColors, sortMonths } from "../src/utils/chartUtils";
import { mergeData } from "../src/utils/dataUtils";

import orders from "../src/data/orders.json";
import products from "../src/data/products.json";
import customers from "../src/data/customers.json";

describe("chartUtils Advanced Tests", () => {

  const merged = mergeData(orders, products, customers);

  it("should correctly group revenue by category", () => {
    const result = groupBy(merged, "category");

    expect(result).toBeDefined();
    expect(Object.keys(result).length).toBeGreaterThan(0);

    // check one known category exists
    expect(result).toHaveProperty("Electronics");

    // all values should be numbers
    Object.values(result).forEach(val => {
      expect(typeof val).toBe("number");
      expect(val).toBeGreaterThan(0);
    });
  });

  it("should return empty object for empty input", () => {
    const result = groupBy([], "category");
    expect(result).toEqual({});
  });

  it("should generate unique HSL colors", () => {
    const colors = generateColors(10);

    expect(colors.length).toBe(10);

    const uniqueColors = new Set(colors);
    expect(uniqueColors.size).toBe(10); // no duplicates

    colors.forEach(color => {
      expect(color).toMatch(/hsl\(/);
    });
  });

  it("should sort months in correct calendar order", () => {
    const monthData = groupBy(merged, "month");
    const sorted = sortMonths(monthData);

    expect(sorted[0]).toBe("Jan");
    expect(sorted[sorted.length - 1]).toBe("Dec");

    expect(sorted).toEqual([
      "Jan","Feb","Mar","Apr","May","Jun",
      "Jul","Aug","Sep","Oct","Nov","Dec"
    ]);
  });

});