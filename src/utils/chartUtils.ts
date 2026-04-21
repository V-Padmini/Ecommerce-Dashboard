import type { MergedData } from "../types";

type GroupedData = Record<string, number>;

const isEmpty = (data: MergedData[]): boolean => data.length === 0;

const initializeGroup = (obj: GroupedData, key: string) => {
  if (!obj[key]) obj[key] = 0;
};

const addValue = (obj: GroupedData, key: string, value: number) => {
  initializeGroup(obj, key);
  obj[key] += value;
};

const getMonthIndex = (m: string): number =>
  new Date(`${m} 1`).getMonth();

export const groupBy = (
  data: MergedData[],
  key: keyof MergedData
): GroupedData => {

  if (isEmpty(data)) return {};

  return data.reduce((acc, item) => {
    addValue(acc, String(item[key]), item.price);
    return acc;
  }, {} as GroupedData);
};

export const generateColors = (count: number): string[] => {
  const generateHue = (i: number) => (i * 360) / count;

  return Array.from({ length: count }, (_, i) =>
    `hsl(${generateHue(i)},70%,60%)`
  );
};

export const sortMonths = (monthData: GroupedData): string[] => {
  return Object.keys(monthData).sort(
    (a, b) => getMonthIndex(a) - getMonthIndex(b)
  );
};