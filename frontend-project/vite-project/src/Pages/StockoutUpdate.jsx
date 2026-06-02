import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const API = "http://localhost:5000/StockOut";

export default function StockoutUpdate() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    StockOutQuantity: "", StockOutUnitPrice: "", StockOutTotalPrice: "", StockOutDate: "",
  });

  useEffect(() => {
    axios.get(`${API}/${id}`).then((res) => {
      const d = res.data;
      setForm({
        StockOutQuantity: d.StockOutQuantity || "",
        StockOutUnitPrice: d.StockOutUnitPrice || "",
        StockOutTotalPrice: d.StockOutTotalPrice || "",
        StockOutDate: d.StockOutDate?.slice(0, 10) || "",
      });
    });
  }, [id]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.put(`${API}/${id}`, form).then(() => navigate("/stockout"));
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white border rounded-lg">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Update Stock Out</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input name="StockOutQuantity" type="number" placeholder="Quantity" value={form.StockOutQuantity} onChange={handleChange} required
          className="w-full px-3 py-2 border rounded text-sm focus:outline-none focus:ring-1 focus:ring-purple-500" />
        <input name="StockOutUnitPrice" type="number" step="0.01" placeholder="Unit Price" value={form.StockOutUnitPrice} onChange={handleChange} required
          className="w-full px-3 py-2 border rounded text-sm focus:outline-none focus:ring-1 focus:ring-purple-500" />
        <input name="StockOutTotalPrice" type="number" step="0.01" placeholder="Total Price" value={form.StockOutTotalPrice} onChange={handleChange} required
          className="w-full px-3 py-2 border rounded text-sm focus:outline-none focus:ring-1 focus:ring-purple-500" />
        <input name="StockOutDate" type="date" value={form.StockOutDate} onChange={handleChange} required
          className="w-full px-3 py-2 border rounded text-sm focus:outline-none focus:ring-1 focus:ring-purple-500" />
        <div className="flex gap-2 pt-1">
          <button type="submit" className="px-4 py-2 bg-purple-600 text-white text-sm rounded hover:bg-purple-700">Update</button>
          <button type="button" onClick={() => navigate("/stockout")} className="px-4 py-2 border text-sm rounded hover:bg-gray-50">Cancel</button>
        </div>
      </form>
    </div>
  );
}
