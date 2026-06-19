import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

import { formatCurrency } from "../utils/currency";

const ProductCard = ({ product, index = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 32 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.25 }}
    transition={{ duration: 0.55, delay: index * 0.05 }}
    className="group overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur"
  >
    <Link to={`/products/${product.slug}`} className="block">
      <div className="relative overflow-hidden px-6 pt-8">
        {product.badge && (
          <span className="absolute left-6 top-6 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[10px] uppercase tracking-[0.35em] text-white/70">
            {product.badge}
          </span>
        )}
        <div className="absolute inset-x-10 top-14 h-24 rounded-full bg-white/20 blur-3xl transition duration-500 group-hover:opacity-100" />
        <img
          src={product.images[0]}
          alt={product.name}
          className="mx-auto h-64 w-full object-contain transition duration-700 group-hover:scale-110"
        />
      </div>

      <div className="space-y-4 p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-white/45">{product.category}</p>
            <h3 className="mt-2 font-display text-2xl text-white">{product.name}</h3>
            <p className="mt-1 text-sm text-slate-300">{product.tagline}</p>
          </div>
          <ArrowUpRight className="mt-1 h-5 w-5 text-white/40 transition group-hover:text-white" />
        </div>
        <div className="flex items-center justify-between text-sm text-white/70">
          <span>{formatCurrency(product.price)}</span>
          <span>{product.reviewCount} reviews</span>
        </div>
      </div>
    </Link>
  </motion.div>
);

export default ProductCard;
