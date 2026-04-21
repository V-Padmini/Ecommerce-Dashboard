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

  useEffect(() => {
    const merged = mergeData(orders, products, customers);
    setData(merged);
    setFilteredData(merged);
  }, []);

  const handleFilters = (filters: FiltersType) => {
    setFilteredData(applyFilters(data, filters));
  };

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