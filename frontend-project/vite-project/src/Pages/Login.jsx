import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const API = "http://localhost:5000/auth";

export default function Login() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await axios.post(
        isLogin ? `${API}/login` : `${API}/signUp`,
        isLogin ? { email: form.email, password: form.password } : form
      );
      alert(res.data.message || "Success");
      if (isLogin) navigate("/spareparts");
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800">SIMS</h1>
          <p className="text-sm text-gray-500 mt-1">{isLogin ? "Sign in" : "Create account"}</p>
        </div>
        {error && (
          <div className="mb-3 p-2 bg-red-50 border border-red-200 text-red-600 text-sm text-center rounded">{error}</div>
        )}
        <form onSubmit={handleSubmit} className="bg-white border rounded-lg p-6 space-y-3">
          {!isLogin && (
            <input name="name" placeholder="Full Name" value={form.name} onChange={handleChange} required
              className="w-full px-3 py-2 border rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500" />
          )}
          <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required
            className="w-full px-3 py-2 border rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500" />
          <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required
            className="w-full px-3 py-2 border rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500" />
          <button type="submit" disabled={loading}
            className="w-full py-2 bg-purple-400 text-white text-sm rounded hover:bg-black  disabled:opacity-50">
            {loading ? "Please wait..." : isLogin ? "Sign In" : "Create Account"}
          </button>
        </form>
        <p className="mt-4 text-center text-sm text-gray-500">
          {isLogin ? "No account?" : "Have an account?"}{" "}
          <button type="button" onClick={() => { setIsLogin(!isLogin); setError(""); }}
            className="text-pink-500 hover:underline">{isLogin ? "Sign Up" : "Sign In"}</button>
        </p>
      </div>
    </div>
  );
}
