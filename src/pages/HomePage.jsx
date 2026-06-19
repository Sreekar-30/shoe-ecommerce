import { motion } from "framer-motion";

import ProductCard from "../components/ProductCard";
import SectionHeading from "../components/SectionHeading";
import HeroSection from "../components/home/HeroSection";
import LoadingSpinner from "../components/LoadingSpinner";
import useProducts from "../hooks/useProducts";

const pressLogos = ["VOGUE", "GQ", "ELLE", "Rolling Stone", "Monocle", "Hypebeast"];

const HomePage = () => {
  const { products, loading, error } = useProducts({ featured: true });
  const heroProduct = products[0];

  if (loading) return <LoadingSpinner />;
  if (error) return <div className="px-4 py-20 text-center text-white">{error}</div>;

  return (
    <div className="space-y-24 pb-24">
      <HeroSection product={heroProduct} />

      <section className="mx-auto max-w-7xl px-4 md:px-8">
        <SectionHeading
          eyebrow="Editorial picks"
          title="Featured silhouettes built for visual drama and daily wear."
          copy="AURELIA blends sport geometry, luxury finishes, and motion-led storytelling into a storefront that reacts to the product you touch."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {products.map((product, index) => (
            <ProductCard key={product._id} product={product} index={index} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid gap-8 rounded-[2.5rem] border border-white/10 bg-black/25 p-8 md:grid-cols-[1fr_1.2fr] md:p-10">
          <SectionHeading
            eyebrow="Why clients love it"
            title="A premium commerce experience with magazine energy."
            copy="Smooth gradients, cinematic product focus, and conversion-first flows bring the luxury sneaker feel into every interaction."
          />

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid gap-4 sm:grid-cols-2"
          >
            {[
              "Dynamic color theming",
              "Stripe-backed checkout",
              "Responsive editorial layout",
              "Admin inventory controls",
            ].map((item) => (
              <div key={item} className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6">
                <p className="text-xs uppercase tracking-[0.35em] text-white/45">Capability</p>
                <p className="mt-4 font-display text-2xl text-white">{item}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/5">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-8 px-4 py-8 md:px-8">
          {pressLogos.map((logo) => (
            <span key={logo} className="font-display text-2xl tracking-[0.12em] text-white/60">
              {logo}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
