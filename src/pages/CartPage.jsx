import { Link } from "react-router-dom";

import useCart from "../hooks/useCart";
import { formatCurrency } from "../utils/currency";

const CartPage = () => {
  const { items, subtotal, removeItem, updateQuantity } = useCart();

  return (
    <section className="mx-auto max-w-6xl px-4 py-14 md:px-8">
      <div className="flex items-end justify-between gap-6">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-white/55">Cart</p>
          <h1 className="mt-4 font-display text-5xl text-white">Your curated bag.</h1>
        </div>
        <p className="text-sm text-white/65">{items.length} line items</p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-4">
          {items.length === 0 && (
            <div className="rounded-[2rem] border border-dashed border-white/15 p-12 text-center text-white/70">
              Your cart is empty. <Link to="/products" className="text-white underline">Start shopping</Link>
            </div>
          )}

          {items.map((item) => (
            <div key={item.id} className="grid gap-4 rounded-[2rem] border border-white/10 bg-white/5 p-5 md:grid-cols-[132px_1fr_auto] md:items-center">
              <img src={item.image} alt={item.name} className="h-32 w-full rounded-[1.5rem] object-cover" />
              <div>
                <h3 className="font-display text-2xl text-white">{item.name}</h3>
                <p className="mt-2 text-sm text-slate-300">{item.color} / Size {item.size}</p>
                <p className="mt-4 text-sm text-white/75">{formatCurrency(item.price)}</p>
              </div>
              <div className="flex flex-col items-start gap-4 md:items-end">
                <input
                  type="number"
                  min="1"
                  value={item.quantity}
                  onChange={(event) => updateQuantity(item.id, Number(event.target.value))}
                  className="w-20 rounded-full border border-white/15 bg-transparent px-4 py-2 text-white outline-none"
                />
                <button onClick={() => removeItem(item.id)} className="text-xs uppercase tracking-[0.3em] text-white/55">
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-black/25 p-6">
          <p className="text-xs uppercase tracking-[0.35em] text-white/55">Summary</p>
          <div className="mt-8 flex items-center justify-between text-sm text-white/70">
            <span>Subtotal</span>
            <span>{formatCurrency(subtotal)}</span>
          </div>
          <div className="mt-4 flex items-center justify-between text-sm text-white/70">
            <span>Shipping</span>
            <span>Free</span>
          </div>
          <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-6 text-lg font-semibold text-white">
            <span>Total</span>
            <span>{formatCurrency(subtotal)}</span>
          </div>

          <Link
            to="/checkout"
            className={`mt-8 block rounded-full px-6 py-4 text-center text-sm font-semibold ${items.length ? "bg-white text-slate-950" : "pointer-events-none bg-white/20 text-white/50"}`}
          >
            Proceed to checkout
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CartPage;
