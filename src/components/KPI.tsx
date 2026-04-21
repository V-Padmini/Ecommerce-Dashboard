import type { MergedData } from "../types";

interface Props {
  data: MergedData[];
}

function KPI({ data }: Props) {

  const calculateRevenue = (): number => {
    return data.reduce((sum, item) => sum + item.price, 0);
  };

  const calculateOrders = (): number => {
    return data.length;
  };

  const revenue = calculateRevenue();
  const orders = calculateOrders();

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