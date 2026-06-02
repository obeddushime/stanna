import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const API = "http://localhost:5000/StockIn";

export default function Stockintable() {
  const [data, setData] = useState([]);

  const fetchData = () => {
    axios.get(API).then((res) => setData(res.data));
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = (id) => {
    if (confirm("Delete this record?"))
      axios.delete(`${API}/${id}`).then(fetchData);
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-gray-800">Stock In</h2>
        <Link to="/stockin/new" className="px-3 py-1.5 bg-purple-600 text-white text-sm rounded hover:bg-purple-700">+ Add</Link>
      </div>
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 border-b">
              <th className="px-4 py-2 text-left text-xs text-gray-500 uppercase">Date</th>
              <th className="px-4 py-2 text-left text-xs text-gray-500 uppercase">Qty</th>
              <th className="px-4 py-2"></th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {data.map((row) => (
              <tr key={row.stock_id} className="hover:bg-gray-50">
                <td className="px-4 py-2 text-gray-700">{row.StockInDate?.slice(0, 10)}</td>
                <td className="px-4 py-2 text-gray-700">{row.StockInQuantity}</td>
                <td className="px-4 py-2 text-right">
                  <Link to={`/stockin/${row.stock_id}`} className="text-purple-600 hover:underline mr-3 text-xs">Edit</Link>
                  <button onClick={() => handleDelete(row.stock_id)} className="text-red-600 hover:underline text-xs">Delete</button>
                </td>
              </tr>
            ))}
            {data.length === 0 && (
              <tr><td colSpan={3} className="px-4 py-6 text-center text-gray-400">No records</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
