import { useState } from "react";
import { Navigate } from "react-router-dom";

import useAuth from "../hooks/useAuth";
import useCart from "../hooks/useCart";
import { createCheckoutSession } from "../services/orderService";
import { formatCurrency } from "../utils/currency";

const CheckoutPage = () => {
  const { items, subtotal } = useCart();
  const { isAuthenticated } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    line1: "",
    city: "",
    state: "",
    postalCode: "",
    country: "United States",
  });

  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (!items.length) return <Navigate to="/cart" replace />;

  const submitHandler = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const response = await createCheckoutSession({
        shippingAddress: form,
        products: items.map((item) => ({
          productId: item.productId,
          color: item.color,
          size: item.size,
          quantity: item.quantity,
        })),
      });
      window.location.href = response.url;
    } catch (err) {
      setError(err.response?.data?.message || "Unable to begin checkout");
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-14 md:px-8">
      <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <form onSubmit={submitHandler} className="rounded-[2rem] border border-white/10 bg-white/5 p-6 md:p-8">
          <p className="text-xs uppercase tracking-[0.35em] text-white/55">Checkout</p>
          <h1 className="mt-4 font-display text-4xl text-white">Delivery details</h1>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {[
              ["fullName", "Full name"],
              ["email", "Email"],
              ["line1", "Street address"],
              ["city", "City"],
              ["state", "State"],
              ["postalCode", "Postal code"],
              ["country", "Country"],
            ].map(([key, label]) => (
              <label key={key} className={key === "line1" ? "md:col-span-2" : ""}>
                <span className="mb-2 block text-sm text-white/70">{label}</span>
                <input
                  required
                  value={form[key]}
                  onChange={(event) => setForm((current) => ({ ...current, [key]: event.target.value }))}
                  className="w-full rounded-[1.25rem] border border-white/15 bg-black/20 px-4 py-3 text-white outline-none"
                />
              </label>
            ))}
          </div>

          {error && <p className="mt-6 rounded-2xl border border-rose-400/30 bg-rose-400/10 p-4 text-sm text-rose-200">{error}</p>}

          <button disabled={loading} className="mt-8 rounded-full bg-white px-6 py-4 text-sm font-semibold text-slate-950 disabled:opacity-60">
            {loading ? "Redirecting to Stripe..." : "Pay with Stripe"}
          </button>
        </form>

        <div className="rounded-[2rem] border border-white/10 bg-black/25 p-6 md:p-8">
          <p className="text-xs uppercase tracking-[0.35em] text-white/55">Order summary</p>
          <div className="mt-8 space-y-4">
            {items.map((item) => (
              <div key={item.id} className="flex items-center gap-4 rounded-[1.5rem] border border-white/10 bg-white/5 p-4">
                <img src={item.image} alt={item.name} className="h-20 w-20 rounded-2xl object-cover" />
                <div className="flex-1">
                  <p className="font-medium text-white">{item.name}</p>
                  <p className="text-sm text-white/55">{item.color} / Size {item.size}</p>
                </div>
                <p className="text-sm text-white/75">{formatCurrency(item.price * item.quantity)}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-6 text-lg font-semibold text-white">
            <span>Total</span>
            <span>{formatCurrency(subtotal)}</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CheckoutPage;
