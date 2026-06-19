import { useGSAP } from "@gsap/react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import useTheme from "../../hooks/useTheme";
import { formatCurrency } from "../../utils/currency";

const HeroSection = ({ product }) => {
  const [activeVariant, setActiveVariant] = useState(product?.variants?.[0]);
  const containerRef = useRef(null);
  const heroRef = useRef(null);
  const { setThemeFromVariant } = useTheme();

  useEffect(() => {
    if (activeVariant) {
      setThemeFromVariant(activeVariant);
    }
  }, [activeVariant, setThemeFromVariant]);

  useGSAP(
    () => {
      gsap.fromTo(
        ".hero-float",
        { y: 12, rotate: -8 },
        { y: -12, rotate: 8, duration: 3.2, repeat: -1, yoyo: true, ease: "sine.inOut" }
      );

      const handleMouseMove = (event) => {
        const rect = heroRef.current?.getBoundingClientRect();
        if (!rect) return;
        const x = (event.clientX - rect.left - rect.width / 2) / rect.width;
        const y = (event.clientY - rect.top - rect.height / 2) / rect.height;

        gsap.to(".hero-parallax", {
          x: x * 28,
          y: y * 28,
          duration: 0.8,
          ease: "power3.out",
        });
      };

      const node = containerRef.current;
      node?.addEventListener("mousemove", handleMouseMove);
      return () => node?.removeEventListener("mousemove", handleMouseMove);
    },
    { scope: containerRef, dependencies: [activeVariant] }
  );

  if (!product || !activeVariant) return null;

  return (
    <section ref={containerRef} className="relative overflow-hidden px-4 pb-16 pt-8 md:px-8 md:pb-24 md:pt-14">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.22),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.1),transparent_32%)]" />

      <div
        ref={heroRef}
        className="hero-shell relative mx-auto grid max-w-7xl items-center gap-10 overflow-hidden rounded-[2.75rem] border border-white/15 px-6 py-10 md:grid-cols-[1.1fr_1fr] md:px-12 md:py-16"
      >
        <div className="absolute left-1/2 top-10 -translate-x-1/2 font-display text-[22vw] font-bold uppercase leading-none text-white/6 md:text-[14rem]">
          Sneaker
        </div>

        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="relative z-10 max-w-xl space-y-8">
          <div className="inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-2 text-[11px] uppercase tracking-[0.45em] text-white/75">
            New season / Motion retail
          </div>
          <div className="space-y-5">
            <p className="text-sm uppercase tracking-[0.4em] text-white/55">{product.category}</p>
            <h1 className="font-display text-5xl font-semibold leading-none text-white md:text-7xl">{product.name}</h1>
            <p className="max-w-lg text-base leading-7 text-slate-200 md:text-lg">{product.description}</p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link to={`/products/${product.slug}`} className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950">
              Buy now
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white"
            >
              Shop collection
              <ShoppingBag className="h-4 w-4" />
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-white/45">Starting at</p>
              <p className="mt-2 font-display text-3xl text-white">{formatCurrency(product.price)}</p>
            </div>
            <div className="h-10 w-px bg-white/10" />
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-white/45">Choose color</p>
              <div className="mt-3 flex items-center gap-3">
                {product.variants.map((variant) => (
                  <button
                    key={variant.slug}
                    onClick={() => setActiveVariant(variant)}
                    className={`h-10 w-10 rounded-full border-2 transition ${activeVariant.slug === variant.slug ? "scale-110 border-white" : "border-white/20"}`}
                    style={{ background: `linear-gradient(135deg, ${variant.gradientFrom}, ${variant.gradientTo})` }}
                    aria-label={variant.name}
                  />
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        <div className="hero-parallax relative z-10 flex items-center justify-center">
          <div className="absolute h-64 w-64 rounded-full blur-3xl md:h-80 md:w-80" style={{ backgroundColor: activeVariant.glow }} />
          <img
            src={activeVariant.heroImage}
            alt={activeVariant.name}
            className="hero-float relative z-10 w-full max-w-2xl object-contain drop-shadow-[0_35px_55px_rgba(0,0,0,0.45)]"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
