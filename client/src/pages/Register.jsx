import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

export default function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try { await register(username, email, pw); toast.success("account created"); nav("/"); }
    catch (err) { toast.error(err.response?.data?.msg || "register failed"); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-sm w-full">
        <h1 className="text-2xl font-bold text-center mb-1">📝 Notes</h1>
        <p className="text-gray-500 text-center mb-8 text-sm">create your account</p>
        <form onSubmit={submit} className="bg-white p-6 rounded-xl border space-y-4">
          <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="username" required minLength={3} className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" />
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="email" required className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" />
          <input type="password" value={pw} onChange={(e) => setPw(e.target.value)} placeholder="password" required minLength={6} className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" />
          <button disabled={loading} className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50">
            {loading ? "..." : "create account"}
          </button>
        </form>
        <p className="text-center text-sm text-gray-500 mt-4">have an account? <Link to="/login" className="text-blue-600 hover:underline">sign in</Link></p>
      </div>
    </div>
  );
}
