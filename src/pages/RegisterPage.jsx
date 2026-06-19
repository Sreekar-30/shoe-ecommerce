import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";

import useAuth from "../hooks/useAuth";

const RegisterPage = () => {
  const navigate = useNavigate();
  const { register, isAuthenticated } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (isAuthenticated) return <Navigate to="/" replace />;

  const submitHandler = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      await register(form);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to create account");
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto max-w-md px-4 py-16">
      <form onSubmit={submitHandler} className="rounded-[2rem] border border-white/10 bg-black/25 p-8">
        <p className="text-xs uppercase tracking-[0.35em] text-white/55">Create account</p>
        <h1 className="mt-4 font-display text-4xl text-white">Join the drop list</h1>
        <div className="mt-8 space-y-4">
          {[
            ["name", "Full name", "text"],
            ["email", "Email address", "email"],
            ["password", "Password", "password"],
          ].map(([field, placeholder, type]) => (
            <input
              key={field}
              required
              type={type}
              placeholder={placeholder}
              value={form[field]}
              onChange={(event) => setForm((current) => ({ ...current, [field]: event.target.value }))}
              className="w-full rounded-[1.25rem] border border-white/15 bg-white/5 px-4 py-3 text-white outline-none"
            />
          ))}
        </div>
        {error && <p className="mt-6 text-sm text-rose-200">{error}</p>}
        <button disabled={loading} className="mt-8 w-full rounded-full bg-white px-6 py-4 text-sm font-semibold text-slate-950">
          {loading ? "Creating account..." : "Register"}
        </button>
        <p className="mt-6 text-sm text-white/60">
          Already registered? <Link to="/login" className="text-white underline">Login</Link>
        </p>
      </form>
    </section>
  );
};

export default RegisterPage;
