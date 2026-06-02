import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const API = "http://localhost:5000/SparePart";

export default function Sparepartform() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", category: "", UnitPrice: "", TotalPrice: "" });

  useEffect(() => {
    if (id) {
      axios.get(`${API}/${id}`).then((res) => {
        const d = res.data;
        setForm({ name: d.name || "", category: d.category || "", UnitPrice: d.UnitPrice || "", TotalPrice: d.TotalPrice || "" });
      });
    }
  }, [id]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const req = id ? axios.put(`${API}/${id}`, form) : axios.post(API, form);
    req.then(() => navigate("/spareparts"));
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white border rounded-lg">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">{id ? "Edit Spare Part" : "Add Spare Part"}</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required
          className="w-full px-3 py-2 border rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500" />
        <input name="category" placeholder="Category" value={form.category} onChange={handleChange} required
          className="w-full px-3 py-2 border rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500" />
        <input name="UnitPrice" type="number" step="0.01" placeholder="Unit Price" value={form.UnitPrice} onChange={handleChange} required
          className="w-full px-3 py-2 border rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500" />
        <input name="TotalPrice" type="number" step="0.01" placeholder="Total Price" value={form.TotalPrice} onChange={handleChange} required
          className="w-full px-3 py-2 border rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500" />
        <div className="flex gap-2 pt-1">
          <button type="submit" className="px-4 py-2 bg-purple-600 text-white text-sm rounded hover:bg-purple-700">{id ? "Update" : "Submit"}</button>
          <button type="button" onClick={() => navigate("/spareparts")} className="px-4 py-2 border text-sm rounded hover:bg-gray-50">Cancel</button>
        </div>
      </form>
    </div>
  );
}
