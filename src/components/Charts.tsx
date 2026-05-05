import { Pie, Bar, Line } from "react-chartjs-2";
import "chart.js/auto";
import { useState, useEffect } from "react";

import type { MergedData } from "../types";
import { groupBy, generateColors, sortMonths } from "../utils/chartUtils";

interface Props {
  data: MergedData[];
}

function Charts({ data }: Props) {

  const [error, setError] = useState<string | null>(null);

  const [categoryData, setCategoryData] = useState<Record<string, number>>({});
  const [regionData, setRegionData] = useState<Record<string, number>>({});
  const [monthData, setMonthData] = useState<Record<string, number>>({});
  const [monthLabels, setMonthLabels] = useState<string[]>([]);

  useEffect(() => {
    try {
      if (!data || data.length === 0) {
        setCategoryData({});
        setRegionData({});
        setMonthData({});
        setMonthLabels([]);
        return;
      }
    generateColors(0);

    const cat = groupBy(data, "category");
   // const cat = groupBy(data, "invalidKey" as keyof MergedData);
      const reg = groupBy(data, "region");
      const mon = groupBy(data, "month");
      const labels = sortMonths(mon);

      setCategoryData(cat);
      setRegionData(reg);
      setMonthData(mon);
      setMonthLabels(labels);

      setError(null);

    } catch (err: unknown) {
      console.error("Charts Error:", err);

      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Failed to load charts");
      }
    }
  }, [data]);

  // ✅ UI STATES

  if (error) {
    return (
      <div className="error">
        <h2>Chart Error</h2>
        <p>{error}</p>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return <h2 className="no-data">No Data</h2>;
  }

  // ✅ SAFE KEYS + COLORS
  const categoryKeys = Object.keys(categoryData);
  const regionKeys = Object.keys(regionData);

  const categoryColors =
    categoryKeys.length > 0
      ? generateColors(categoryKeys.length)
      : [];

  const regionColors =
    regionKeys.length > 0
      ? generateColors(regionKeys.length)
      : [];

  // ✅ EXTRA DEFENSIVE (optional but strong)
  if (categoryKeys.length === 0 && regionKeys.length === 0) {
    return <h2>No Chart Data Available</h2>;
  }

  return (
    <div className="charts">

      {/* PIE */}
      <div className="card">
        <h3>Category Sales</h3>
        <Pie
          data={{
            labels: categoryKeys,
            datasets: [
              {
                data: Object.values(categoryData),
                backgroundColor: categoryColors
              }
            ]
          }}
        />
      </div>

      {/* BAR */}
      <div className="card">
        <h3>Region Revenue</h3>
        <Bar
          data={{
            labels: regionKeys,
            datasets: [
              {
                label: "Revenue",
                data: Object.values(regionData),
                backgroundColor: regionColors
              }
            ]
          }}
        />
      </div>

      {/* LINE */}
      <div className="card">
        <h3>Monthly Revenue</h3>
        <Line
          data={{
            labels: monthLabels,
            datasets: [
              {
                label: "Revenue",
                data: monthLabels.map(m => monthData[m] || 0),
                borderColor: "hsl(210,70%,50%)",
                backgroundColor: "hsl(210,70%,70%)"
              }
            ]
          }}
        />
      </div>

    </div>
  );
}

export default Charts;