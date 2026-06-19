import { Menu, ShoppingBag, User, X } from "lucide-react";
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

import useAuth from "../hooks/useAuth";
import useCart from "../hooks/useCart";

const navItems = [
  { label: "Home", to: "/" },
  { label: "Collection", to: "/products" },
  { label: "Checkout", to: "/checkout" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { itemCount } = useCart();
  const { isAuthenticated, logout } = useAuth();

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-8">
        <Link to="/" className="font-display text-2xl font-bold tracking-[0.3em] text-white">
          AURELIA
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `text-sm uppercase tracking-[0.32em] transition ${isActive ? "text-white" : "text-white/60 hover:text-white"}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-4 md:flex">
          <Link to="/login" className="rounded-full border border-white/10 p-3 text-white/80 transition hover:text-white">
            <User className="h-4 w-4" />
          </Link>
          <Link
            to="/cart"
            className="relative rounded-full border border-white/10 p-3 text-white/80 transition hover:text-white"
          >
            <ShoppingBag className="h-4 w-4" />
            {itemCount > 0 && (
              <span className="absolute -right-1 -top-1 rounded-full bg-white px-1.5 py-0.5 text-[10px] font-bold text-slate-950">
                {itemCount}
              </span>
            )}
          </Link>
          {isAuthenticated && (
            <button onClick={logout} className="text-xs uppercase tracking-[0.3em] text-white/60 transition hover:text-white">
              Logout
            </button>
          )}
        </div>

        <button onClick={() => setOpen((value) => !value)} className="rounded-full border border-white/10 p-3 md:hidden">
          {open ? <X className="h-4 w-4 text-white" /> : <Menu className="h-4 w-4 text-white" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/10 px-4 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            {navItems.map((item) => (
              <Link key={item.to} to={item.to} onClick={() => setOpen(false)} className="text-sm uppercase tracking-[0.32em] text-white/75">
                {item.label}
              </Link>
            ))}
            <Link to="/cart" onClick={() => setOpen(false)} className="text-sm uppercase tracking-[0.32em] text-white/75">
              Cart ({itemCount})
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
