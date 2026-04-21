import type { MergedData, FiltersType } from "../types";
const isAll = (f: string): boolean => f === "All";

const matchFilter = (value: string, filter: string): boolean =>
  isAll(filter) || value === filter;

const applySingleFilter = (
  data: MergedData[],
  key: keyof MergedData,
  value: string
): MergedData[] => {
  return data.filter(d => matchFilter(String(d[key]), value));
};

export const applyFilters = (
  data: MergedData[],
  filters: FiltersType
): MergedData[] => {

  let result = [...data];

  result = applySingleFilter(result, "category", filters.category);
  result = applySingleFilter(result, "region", filters.region);
  result = applySingleFilter(result, "paymentMethod", filters.paymentMethod);
  result = applySingleFilter(result, "month", filters.month);

  return result;
};

export const getUniqueValues = (
  data: MergedData[],
  key: keyof MergedData
): string[] => ["All", ...new Set(data.map(d => String(d[key])))];