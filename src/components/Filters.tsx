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

  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFilters(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  // ✅ SAFE UNIQUE VALUES
  const unique = (key: keyof MergedData): string[] => {
    try {
      return getUniqueValues(data, key);
    } catch (err: unknown) {
      console.error("Filter Unique Error:", err);

      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Failed to load filter options");
      }

      return ["All"]; // fallback
    }
  };

  // ✅ SAFE APPLY FILTERS
  const handleApply = () => {
    try {
      applyFilters(filters);
      setError(null);
    } catch (err: unknown) {
      console.error("Apply Filter Error:", err);

      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Filter failed");
      }
    }
  };

  return (
    <div className="filters">

      {/* ERROR UI */}
      {error && (
        <div className="error">
          <p>{error}</p>
        </div>
      )}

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

      <button onClick={handleApply}>
        Apply Filters
      </button>

    </div>
  );
}

export default Filters;