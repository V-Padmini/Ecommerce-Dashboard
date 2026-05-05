import { groupBy, generateColors, sortMonths } from "../src/utils/chartUtils";
import { mergeData } from "../src/utils/dataUtils";
import { ValidationError } from "../src/errors";

import orders from "../src/data/orders.json";
import products from "../src/data/products.json";
import customers from "../src/data/customers.json";

describe("chartUtils Advanced Tests", () => {

  const merged = mergeData(orders, products, customers);

  it("should correctly group revenue by category", () => {
    const result = groupBy(merged, "category");

    expect(result).toBeDefined();
    expect(Object.keys(result).length).toBeGreaterThan(0);
    expect(result).toHaveProperty("Electronics");

    Object.values(result).forEach(val => {
      expect(typeof val).toBe("number");
      expect(val).toBeGreaterThan(0);
    });
  });

  it("should throw error for empty input", () => {
    expect(() => groupBy([], "category"))
      .toThrow("No data to group");
  });

  it("should throw ValidationError for empty input", () => {
    expect(() => groupBy([], "category"))
      .toThrow(ValidationError);
  });

  it("should throw error for invalid key", () => {
    const badData = [{ price: 100 } as any];

    expect(() => groupBy(badData, "category"))
      .toThrow("Invalid key");
  });

  it("should generate unique HSL colors", () => {
    const colors = generateColors(10);

    expect(colors.length).toBe(10);
    expect(new Set(colors).size).toBe(10);

    colors.forEach(color => {
      expect(color).toMatch(/hsl\(/);
    });
  });

  it("should throw error for invalid color count", () => {
    expect(() => generateColors(0))
      .toThrow();
  });

  it("should sort months in correct order", () => {
    const monthData = groupBy(merged, "month");
    const sorted = sortMonths(monthData);

    for (let i = 0; i < sorted.length - 1; i++) {
      const current = new Date(`${sorted[i]} 1`).getMonth();
      const next = new Date(`${sorted[i + 1]} 1`).getMonth();

      expect(current).toBeLessThanOrEqual(next);
    }
  });

});