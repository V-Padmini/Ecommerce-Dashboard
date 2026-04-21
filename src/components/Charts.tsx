import { Pie, Bar, Line } from "react-chartjs-2";
import "chart.js/auto";
import type { MergedData } from "../types";
import { groupBy, generateColors, sortMonths } from "../utils/chartUtils";

interface Props {
  data: MergedData[];
}

function Charts({ data }: Props) {

  if (data.length === 0) return <h2 className="no-data">No Data</h2>;

  const categoryData = groupBy(data, "category");
  const regionData = groupBy(data, "region");
  const monthData = groupBy(data, "month");

  const monthLabels = sortMonths(monthData);

  return (
    <div className="charts">

      {/* PIE */}
      <div className="card">
        <h3>Category Sales</h3>
        <Pie
          data={{
            labels: Object.keys(categoryData),
            datasets: [
              {
                data: Object.values(categoryData),
                backgroundColor: generateColors(Object.keys(categoryData).length)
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
            labels: Object.keys(regionData),
            datasets: [
              {
                label: "Revenue",
                data: Object.values(regionData),
                backgroundColor: generateColors(Object.keys(regionData).length)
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
                data: monthLabels.map(m => monthData[m]),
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