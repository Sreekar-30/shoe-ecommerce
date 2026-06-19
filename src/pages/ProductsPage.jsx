import { useMemo, useState } from "react";

import LoadingSpinner from "../components/LoadingSpinner";
import ProductCard from "../components/ProductCard";
import SectionHeading from "../components/SectionHeading";
import useProducts from "../hooks/useProducts";

const ProductsPage = () => {
  const [category, setCategory] = useState("All");
  const { products, loading, error } = useProducts();

  const categories = useMemo(() => ["All", ...new Set(products.map((product) => product.category))], [products]);
  const filtered = category === "All" ? products : products.filter((product) => product.category === category);

  if (loading) return <LoadingSpinner label="Loading collection..." />;
  if (error) return <div className="px-4 py-20 text-center text-white">{error}</div>;

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 md:px-8 md:py-20">
      <SectionHeading
        eyebrow="Collection"
        title="Luxury performance silhouettes for every mode."
        copy="Browse the current drop, filter by category, and step into product pages with size, color, and checkout-ready purchasing."
      />

      <div className="mt-10 flex flex-wrap gap-3">
        {categories.map((item) => (
          <button
            key={item}
            onClick={() => setCategory(item)}
            className={`rounded-full px-5 py-2 text-sm uppercase tracking-[0.28em] transition ${category === item ? "bg-white text-slate-950" : "border border-white/15 text-white/70"}`}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {filtered.map((product, index) => (
          <ProductCard key={product._id} product={product} index={index} />
        ))}
      </div>
    </section>
  );
};

export default ProductsPage;
