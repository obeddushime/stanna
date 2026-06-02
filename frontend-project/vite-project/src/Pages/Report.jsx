import { useState, useEffect } from "react";
import axios from "axios";

export default function Report() {
  const [spareparts, setSpareparts] = useState([]);
  const [stockin, setStockin] = useState([]);
  const [stockout, setStockout] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/SparePart").then((r) => setSpareparts(r.data));
    axios.get("http://localhost:5000/StockIn").then((r) => setStockin(r.data));
    axios.get("http://localhost:5000/StockOut").then((r) => setStockout(r.data));
  }, []);

  const totalValue = spareparts.reduce((s, r) => s + Number(r.TotalPrice || 0), 0);
  const totalIn = stockin.reduce((s, r) => s + Number(r.StockInQuantity || 0), 0);
  const totalOut = stockout.reduce((s, r) => s + Number(r.StockOutQuantity || 0), 0);

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Report</h2>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        {[
          ["Total Parts", spareparts.length],
          ["Total Value", totalValue.toFixed(2)],
          ["Stock In Qty", totalIn],
          ["Stock Out Qty", totalOut],
        ].map(([label, value]) => (
          <div key={label} className="bg-white border rounded-lg p-4">
            <p className="text-xs text-gray-500">{label}</p>
            <p className="text-xl font-semibold text-gray-800 mt-1">{value}</p>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {[
          ["Recent Spare Parts", spareparts.slice(0, 5).map((p) => [p.name, p.TotalPrice])],
          ["Recent Stock In", stockin.slice(0, 5).map((r) => [`Qty: ${r.StockInQuantity}`, r.StockInDate?.slice(0, 10)])],
          ["Recent Stock Out", stockout.slice(0, 5).map((r) => [`Qty: ${r.StockOutQuantity}`, r.StockOutDate?.slice(0, 10)])],
        ].map(([title, items]) => (
          <div key={title} className="bg-white border rounded-lg p-4">
            <h3 className="text-sm font-semibold text-gray-700 mb-2">{title}</h3>
            <ul className="space-y-1">
              {items.map((item, i) => (
                <li key={i} className="text-xs text-gray-600 flex justify-between">
                  <span>{item[0]}</span>
                  <span>{item[1]}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
