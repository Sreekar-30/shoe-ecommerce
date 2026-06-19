import { motion } from "framer-motion";
import { Minus, Plus, Star } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";

import LoadingSpinner from "../components/LoadingSpinner";
import useCart from "../hooks/useCart";
import useProduct from "../hooks/useProduct";
import useTheme from "../hooks/useTheme";
import { formatCurrency } from "../utils/currency";

const ProductDetailsPage = () => {
  const { slug } = useParams();
  const { product, loading, error } = useProduct(slug);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();
  const { setThemeFromVariant } = useTheme();

  useEffect(() => {
    if (product) {
      setSelectedVariant(product.variants[0]);
      setSelectedSize(product.sizes[0]);
    }
  }, [product]);

  useEffect(() => {
    if (selectedVariant) {
      setThemeFromVariant(selectedVariant);
    }
  }, [selectedVariant, setThemeFromVariant]);

  const gallery = useMemo(() => selectedVariant?.gallery || product?.images || [], [product, selectedVariant]);

  if (loading) return <LoadingSpinner label="Loading product details..." />;
  if (error) return <div className="px-4 py-20 text-center text-white">{error}</div>;
  if (!product || !selectedVariant) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 md:px-8 md:py-16">
      <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} className="rounded-[2.5rem] border border-white/10 bg-white/5 p-6">
          <div className="rounded-[2rem] bg-white/5 p-6">
            <img src={selectedVariant.heroImage} alt={product.name} className="mx-auto h-[420px] w-full object-contain" />
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {gallery.map((image) => (
              <img key={image} src={image} alt={product.name} className="h-48 w-full rounded-[1.5rem] object-cover" />
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="space-y-8">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-white/55">{product.category}</p>
            <h1 className="mt-4 font-display text-5xl text-white">{product.name}</h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-slate-300">{product.description}</p>
          </div>

          <div className="flex items-center gap-4 text-sm text-white/70">
            <span className="flex items-center gap-2"><Star className="h-4 w-4 fill-current text-amber-400" /> {product.rating}</span>
            <span>{product.reviewCount} verified reviews</span>
          </div>

          <div className="flex items-end gap-4">
            <p className="font-display text-4xl text-white">{formatCurrency(product.price)}</p>
            {product.compareAtPrice && <p className="pb-1 text-lg text-white/35 line-through">{formatCurrency(product.compareAtPrice)}</p>}
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-white/55">Colorways</p>
            <div className="mt-4 flex flex-wrap gap-3">
              {product.variants.map((variant) => (
                <button
                  key={variant.slug}
                  onClick={() => setSelectedVariant(variant)}
                  className={`rounded-full border px-4 py-2 text-sm ${selectedVariant.slug === variant.slug ? "border-white bg-white text-slate-950" : "border-white/15 text-white/70"}`}
                >
                  {variant.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-white/55">Sizes</p>
            <div className="mt-4 flex flex-wrap gap-3">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`h-12 min-w-12 rounded-2xl border text-sm ${selectedSize === size ? "border-white bg-white text-slate-950" : "border-white/15 text-white/70"}`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center rounded-full border border-white/15 bg-white/5 px-4 py-3">
              <button onClick={() => setQuantity((value) => Math.max(1, value - 1))} className="text-white/70">
                <Minus className="h-4 w-4" />
              </button>
              <span className="px-6 font-medium text-white">{quantity}</span>
              <button onClick={() => setQuantity((value) => value + 1)} className="text-white/70">
                <Plus className="h-4 w-4" />
              </button>
            </div>
            <button
              onClick={() =>
                addItem({
                  id: `${product._id}-${selectedVariant.slug}-${selectedSize}`,
                  productId: product._id,
                  name: product.name,
                  slug: product.slug,
                  image: selectedVariant.heroImage,
                  color: selectedVariant.name,
                  size: selectedSize,
                  quantity,
                  price: product.price,
                })
              }
              className="rounded-full bg-white px-7 py-4 text-sm font-semibold text-slate-950"
            >
              Add to cart
            </button>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6">
              <p className="text-xs uppercase tracking-[0.35em] text-white/55">Story</p>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-300">
                {product.story.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6">
              <p className="text-xs uppercase tracking-[0.35em] text-white/55">Tech Specs</p>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-300">
                {product.techSpecs.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProductDetailsPage;
