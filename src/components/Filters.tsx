import { useState } from "react";
import type { MergedData, FiltersType } from "../types";
import { getUniqueValues } from "../utils/filterUtils";

interface Props {
  data: MergedData[];
  applyFilters: (filters: FiltersType) => void;
}

function Filters({ data, applyFilters }: Props) {

  const [filters, setFilters] = useState<FiltersType>({
    category: "All",
    region: "All",
    paymentMethod: "All",
    month: "All"
  });

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    });
  };

  const unique = (key: keyof MergedData): string[] => {
    return getUniqueValues(data, key);
  };

  return (
    <div className="filters">

      <select name="category" onChange={handleChange}>
        {unique("category").map(v => (
          <option key={v} value={v}>{v}</option>
        ))}
      </select>

      <select name="region" onChange={handleChange}>
        {unique("region").map(v => (
          <option key={v} value={v}>{v}</option>
        ))}
      </select>

      <select name="paymentMethod" onChange={handleChange}>
        {unique("paymentMethod").map(v => (
          <option key={v} value={v}>{v}</option>
        ))}
      </select>

      <select name="month" onChange={handleChange}>
        {unique("month").map(v => (
          <option key={v} value={v}>{v}</option>
        ))}
      </select>

      <button onClick={() => applyFilters(filters)}>
        Apply Filters
      </button>

    </div>
  );
}

export default Filters;