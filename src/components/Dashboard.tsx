import { useEffect, useState } from "react";
import customers from "../data/customers.json";
import products from "../data/products.json";
import orders from "../data/orders.json";

import KPI from "./KPI";
import Filters from "./Filters";
import Charts from "./Charts";

import { mergeData } from "../utils/dataUtils";
import { applyFilters } from "../utils/filterUtils";

import type { MergedData, FiltersType } from "../types";

function Dashboard() {

  const [data, setData] = useState<MergedData[]>([]);
  const [filteredData, setFilteredData] = useState<MergedData[]>([]);

  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // ✅ LOAD DATA WITH ERROR HANDLING
  useEffect(() => {
    try {
      setLoading(true);

      const merged = mergeData(orders, products, customers);

      setData(merged);
      setFilteredData(merged);

    } catch (err: any) {
      console.error("Dashboard Load Error:", err);
      setError(err.message || "Failed to load data");
    } finally {
      setLoading(false);
    }
  }, []);

  // ✅ FILTER WITH ERROR HANDLING
  const handleFilters = (filters: FiltersType) => {
    try {
      const result = applyFilters(data, filters);
      setFilteredData(result);
    } catch (err: any) {
      console.error("Filter Error:", err);
      setError(err.message || "Filtering failed");
    }
  };

  // ✅ UI STATES

  if (loading) {
    return <h2>Loading dashboard...</h2>;
  }

  if (error) {
    return (
      <div className="error">
        <h2>Something went wrong</h2>
        <p>{error}</p>
      </div>
    );
  }

  if (data.length === 0) {
    return <h2>No Data Available</h2>;
  }

  return (
    <div>
      <h1 className="title">E-Commerce Dashboard</h1>

      <KPI data={filteredData} />

      <Filters data={data} applyFilters={handleFilters} />

      <Charts data={filteredData} />
    </div>
  );
}

export default Dashboard;