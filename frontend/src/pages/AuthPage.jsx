import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuctionStore } from "../store/auctionStore";

const AuthPage = () => {
  const navigate = useNavigate();
  const { login, register } = useAuctionStore();
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "user" });
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      if (isLogin) await login({ email: form.email, password: form.password });
      else await register(form);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Auth failed");
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <form onSubmit={submit} className="w-full max-w-md rounded-xl border border-cyan-400/20 bg-slate-900/80 p-6">
        <h2 className="text-2xl font-bold text-cyan-300">{isLogin ? "Login" : "Register"}</h2>
        {!isLogin && <input className="mt-4 w-full rounded bg-slate-800 p-2" placeholder="Name" onChange={(e) => setForm({ ...form, name: e.target.value })} required />}
        <input className="mt-4 w-full rounded bg-slate-800 p-2" type="email" placeholder="Email" onChange={(e) => setForm({ ...form, email: e.target.value })} required />
        <input className="mt-4 w-full rounded bg-slate-800 p-2" type="password" placeholder="Password" onChange={(e) => setForm({ ...form, password: e.target.value })} required />
        {!isLogin && (
          <select className="mt-4 w-full rounded bg-slate-800 p-2" onChange={(e) => setForm({ ...form, role: e.target.value })}>
            <option value="user">User (Team Owner)</option>
            <option value="admin">Admin</option>
          </select>
        )}
        {error && <p className="mt-3 text-sm text-rose-300">{error}</p>}
        <button className="mt-5 w-full rounded bg-cyan-400 p-2 font-bold text-slate-900">{isLogin ? "Login" : "Create Account"}</button>
        <button type="button" onClick={() => setIsLogin(!isLogin)} className="mt-3 w-full text-sm text-cyan-300">
          {isLogin ? "Need an account? Register" : "Already have an account? Login"}
        </button>
      </form>
    </main>
  );
};

export default AuthPage;
