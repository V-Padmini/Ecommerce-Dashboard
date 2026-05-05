import type { MergedData } from "../types";
import { ValidationError } from "../errors";
import { handleError } from "./errorUtils";

type GroupedData = Record<string, number>;

const isEmpty = (data: MergedData[]): boolean => data.length === 0;

const initializeGroup = (obj: GroupedData, key: string) => {
  if (!obj[key]) obj[key] = 0;
};

const addValue = (obj: GroupedData, key: string, value: number) => {
  initializeGroup(obj, key);
  obj[key] += value;
};

const getMonthIndex = (m: string): number => {
  const index = new Date(`${m} 1`).getMonth();

  if (isNaN(index)) {
    throw new ValidationError(`Invalid month: ${m}`);
  }

  return index;
};

export const groupBy = (
  data: MergedData[],
  key: keyof MergedData
): GroupedData => {
  try {
    if (!data) {
      throw new ValidationError("Data is undefined");
    }

    if (isEmpty(data)) {
      throw new ValidationError("No data to group");
    }

    return data.reduce((acc, item) => {
      const value = item[key];

      if (!value) {
        throw new ValidationError(`Invalid key: ${String(key)}`);
      }

      if (typeof item.price !== "number") {
        throw new ValidationError("Invalid price value");
      }

      addValue(acc, String(value), item.price);
      return acc;
    }, {} as GroupedData);

  } catch (err) {
    throw handleError(err);
  }
};

export const generateColors = (count: number): string[] => {
  try {
    if (count <= 0) {
      throw new ValidationError("Color count must be greater than 0");
    }

    const generateHue = (i: number) => (i * 360) / count;

    return Array.from({ length: count }, (_, i) =>
      `hsl(${generateHue(i)},70%,60%)`
    );

  } catch (err) {
    throw handleError(err);
  }
};

export const sortMonths = (monthData: GroupedData): string[] => {
  try {
    if (!monthData || Object.keys(monthData).length === 0) {
      throw new ValidationError("No month data available");
    }

    return Object.keys(monthData).sort(
      (a, b) => getMonthIndex(a) - getMonthIndex(b)
    );

  } catch (err) {
    throw handleError(err);
  }
};