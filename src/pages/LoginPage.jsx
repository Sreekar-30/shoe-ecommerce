import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";

import useAuth from "../hooks/useAuth";

const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, isAuthenticated } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (isAuthenticated) return <Navigate to={location.state?.from || "/"} replace />;

  const submitHandler = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      await login(form);
      navigate(location.state?.from || "/");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to log in");
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto max-w-md px-4 py-16">
      <form onSubmit={submitHandler} className="rounded-[2rem] border border-white/10 bg-black/25 p-8">
        <p className="text-xs uppercase tracking-[0.35em] text-white/55">Welcome back</p>
        <h1 className="mt-4 font-display text-4xl text-white">Log into AURELIA</h1>
        <div className="mt-8 space-y-4">
          {["email", "password"].map((field) => (
            <input
              key={field}
              required
              type={field}
              placeholder={field === "email" ? "Email address" : "Password"}
              value={form[field]}
              onChange={(event) => setForm((current) => ({ ...current, [field]: event.target.value }))}
              className="w-full rounded-[1.25rem] border border-white/15 bg-white/5 px-4 py-3 text-white outline-none"
            />
          ))}
        </div>
        {error && <p className="mt-6 text-sm text-rose-200">{error}</p>}
        <button disabled={loading} className="mt-8 w-full rounded-full bg-white px-6 py-4 text-sm font-semibold text-slate-950">
          {loading ? "Signing in..." : "Login"}
        </button>
        <p className="mt-6 text-sm text-white/60">
          Need an account? <Link to="/register" className="text-white underline">Register</Link>
        </p>
      </form>
    </section>
  );
};

export default LoginPage;
