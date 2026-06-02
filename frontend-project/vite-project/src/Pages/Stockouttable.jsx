import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const API = "http://localhost:5000/StockOut";

export default function Stockouttable() {
  const [data, setData] = useState([]);

  const fetchData = () => { axios.get(API).then((res) => setData(res.data)); };

  useEffect(() => { fetchData(); }, []);

  const handleDelete = (id) => {
    if (confirm("Delete?"))
      axios.delete(`${API}/${id}`).then(fetchData);
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-gray-800">Stock Out</h2>
        <Link to="/stockout/new" className="px-3 py-1.5 bg-purple-600 text-white text-sm rounded hover:bg-purple-700">+ Add</Link>
      </div>
      <div className="bg-white border rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 border-b">
              <th className="px-4 py-2 text-left text-xs text-gray-500 uppercase">Qty</th>
              <th className="px-4 py-2 text-left text-xs text-gray-500 uppercase">Unit Price</th>
              <th className="px-4 py-2 text-left text-xs text-gray-500 uppercase">Total</th>
              <th className="px-4 py-2 text-left text-xs text-gray-500 uppercase">Date</th>
              <th className="px-4 py-2"></th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {data.map((row) => (
              <tr key={row.Out_id} className="hover:bg-gray-50">
                <td className="px-4 py-2 text-gray-800">{row.StockOutQuantity}</td>
                <td className="px-4 py-2 text-gray-600">{row.StockOutUnitPrice}</td>
                <td className="px-4 py-2 text-gray-600">{row.StockOutTotalPrice}</td>
                <td className="px-4 py-2 text-gray-600">{row.StockOutDate?.slice(0, 10)}</td>
                <td className="px-4 py-2 text-right">
                  <Link to={`/stockout/${row.Out_id}`} className="text-purple-600 hover:underline mr-2 text-xs">Edit</Link>
                  <button onClick={() => handleDelete(row.Out_id)} className="text-red-600 hover:underline text-xs">Delete</button>
                </td>
              </tr>
            ))}
            {data.length === 0 && (
              <tr><td colSpan={5} className="px-4 py-6 text-center text-gray-400">No records</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
