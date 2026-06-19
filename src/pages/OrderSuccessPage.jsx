import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

import LoadingSpinner from "../components/LoadingSpinner";
import useCart from "../hooks/useCart";
import { verifyOrder } from "../services/orderService";
import { formatCurrency } from "../utils/currency";

const OrderSuccessPage = () => {
  const [searchParams] = useSearchParams();
  const [order, setOrder] = useState(null);
  const [error, setError] = useState("");
  const { clearCart } = useCart();

  useEffect(() => {
    const sessionId = searchParams.get("session_id");
    const confirmOrder = async () => {
      try {
        const response = await verifyOrder(sessionId);
        setOrder(response);
        clearCart();
      } catch (err) {
        setError(err.response?.data?.message || "Unable to verify order");
      }
    };

    if (sessionId) {
      confirmOrder();
    } else {
      setError("Missing Stripe session");
    }
  }, [clearCart, searchParams]);

  if (!order && !error) return <LoadingSpinner label="Verifying payment..." />;

  return (
    <section className="mx-auto max-w-4xl px-4 py-16 text-center">
      <div className="rounded-[2rem] border border-white/10 bg-black/25 p-8 md:p-12">
        {error ? (
          <>
            <h1 className="font-display text-4xl text-white">Payment verification failed</h1>
            <p className="mt-4 text-slate-300">{error}</p>
          </>
        ) : (
          <>
            <p className="text-xs uppercase tracking-[0.35em] text-emerald-300">Payment confirmed</p>
            <h1 className="mt-4 font-display text-5xl text-white">Your order is locked in.</h1>
            <p className="mx-auto mt-4 max-w-2xl text-slate-300">
              We verified the Stripe session on the backend and created your order securely. You&apos;ll receive status updates as it moves from processing to delivery.
            </p>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
                <p className="text-xs uppercase tracking-[0.3em] text-white/50">Order total</p>
                <p className="mt-4 font-display text-3xl text-white">{formatCurrency(order.totalPrice)}</p>
              </div>
              <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
                <p className="text-xs uppercase tracking-[0.3em] text-white/50">Payment</p>
                <p className="mt-4 font-display text-3xl text-white">{order.paymentStatus}</p>
              </div>
              <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
                <p className="text-xs uppercase tracking-[0.3em] text-white/50">Status</p>
                <p className="mt-4 font-display text-3xl text-white">{order.orderStatus}</p>
              </div>
            </div>
          </>
        )}
        <Link to="/products" className="mt-10 inline-flex rounded-full bg-white px-6 py-4 text-sm font-semibold text-slate-950">
          Continue shopping
        </Link>
      </div>
    </section>
  );
};

export default OrderSuccessPage;
