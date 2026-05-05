import type { MergedData } from "../types";
import { useState, useEffect } from "react";

interface Props {
  data: MergedData[];
}

function KPI({ data }: Props) {

  const [revenue, setRevenue] = useState<number>(0);
  const [orders, setOrders] = useState<number>(0);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      if (!data || data.length === 0) {
        setRevenue(0);
        setOrders(0);
        return;
      }

      const totalRevenue = data.reduce((sum, item) => {
        if (typeof item.price !== "number") {
          console.warn("Invalid price detected:", item);
          return sum; // skip bad record
        }
        return sum + item.price;
      }, 0);

      setRevenue(totalRevenue);
      setOrders(data.length);
      setError(null);

    } catch (err: unknown) {
      console.error("KPI Error:", err);

      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Failed to calculate KPIs");
      }
    }
  }, [data]);

  // ✅ ERROR UI
  if (error) {
    return (
      <div className="error">
        <h3>KPI Error</h3>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="kpi-container">

      <div className="kpi">
        <h3>Total Revenue</h3>
        <p>₹{revenue}</p>
      </div>

      <div className="kpi">
        <h3>Total Orders</h3>
        <p>{orders}</p>
      </div>

    </div>
  );
}

export default KPI;