import type { MergedData, FiltersType } from "../types";
import { ValidationError } from "../errors";
import { handleError } from "./errorUtils";
import { logger } from "../services/logger";

const isAll = (f: string): boolean => f === "All";

const matchFilter = (value: string, filter: string): boolean =>
  isAll(filter) || value === filter;

const applySingleFilter = (
  data: MergedData[],
  key: keyof MergedData,
  value: string
): MergedData[] => {

  return data.filter(d => {
    const field = d[key];

    if (field === undefined || field === null) {
      logger.warn(`Missing field '${String(key)}' in record`, d);
      return false; // skip bad record
    }

    return matchFilter(String(field), value);
  });
};

export const applyFilters = (
  data: MergedData[],
  filters: FiltersType
): MergedData[] => {

  try {
    if (!data) {
      throw new ValidationError("Data is undefined");
    }

    if (!filters) {
      throw new ValidationError("Filters are undefined");
    }

    if (data.length === 0) {
      logger.warn("Empty dataset received for filtering");
      return [];
    }

    let result = [...data];

    result = applySingleFilter(result, "category", filters.category);
    result = applySingleFilter(result, "region", filters.region);
    result = applySingleFilter(result, "paymentMethod", filters.paymentMethod);
    result = applySingleFilter(result, "month", filters.month);

    return result;

  } catch (err) {
    throw handleError(err);
  }
};

export const getUniqueValues = (
  data: MergedData[],
  key: keyof MergedData
): string[] => {

  try {
    if (!data) {
      throw new ValidationError("Data is undefined");
    }

    if (data.length === 0) {
      logger.warn("Empty data for unique values");
      return ["All"];
    }

    const values = data
      .map(d => {
        const val = d[key];

        if (val === undefined || val === null) {
          logger.warn(`Invalid value for key '${String(key)}'`, d);
          return null;
        }

        return String(val);
      })
      .filter((v): v is string => v !== null);

    return ["All", ...new Set(values)];

  } catch (err) {
    throw handleError(err);
  }
};