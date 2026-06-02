import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const API = "http://localhost:5000/StockIn";

export default function Stockinform() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    StockInQuantity: "",
    StockInDate: "",
  });

  useEffect(() => {
    if (id) {
      axios.get(`${API}/${id}`).then((res) => {
        const d = res.data;
        setForm({
          StockInQuantity: d.StockInQuantity || "",
          StockInDate: d.StockInDate?.slice(0, 10) || "",
        });
      });
    }
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const req = id
      ? axios.put(`${API}/${id}`, form)
      : axios.post(API, form);
    req.then(() => navigate("/stockin"));
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white border border-gray-200 rounded-lg">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">
        {id ? "Edit Stock In" : "Add Stock In"}
      </h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input name="StockInDate" type="date" value={form.StockInDate} onChange={handleChange} required
          className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500" />
        <input name="StockInQuantity" type="number" placeholder="Quantity" value={form.StockInQuantity} onChange={handleChange} required
          className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500" />
        <div className="flex gap-2 pt-1">
          <button type="submit"
            className="px-4 py-2 bg-purple-600 text-white text-sm rounded hover:bg-purple-700">
            {id ? "Update" : "Submit"}
          </button>
          <button type="button" onClick={() => navigate("/stockin")}
            className="px-4 py-2 border border-gray-300 text-sm rounded hover:bg-gray-50">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
