const Footer = () => (
  <footer className="border-t border-white/10 bg-black/40">
    <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 text-sm text-slate-400 md:grid-cols-4 md:px-8">
      <div>
        <p className="font-display text-xl text-white">AURELIA</p>
        <p className="mt-4 leading-7">Premium sneaker commerce designed around motion, material, and modern culture.</p>
      </div>
      <div>
        <p className="text-xs uppercase tracking-[0.35em] text-white/70">Support</p>
        <p className="mt-4">hello@aurelia.store</p>
        <p className="mt-2">+1 (555) 240-0099</p>
      </div>
      <div>
        <p className="text-xs uppercase tracking-[0.35em] text-white/70">Delivery</p>
        <p className="mt-4">Free shipping above $200.</p>
        <p className="mt-2">7-day easy exchange.</p>
      </div>
      <div>
        <p className="text-xs uppercase tracking-[0.35em] text-white/70">Explore</p>
        <p className="mt-4">Performance runners</p>
        <p className="mt-2">Luxury court silhouettes</p>
      </div>
    </div>
  </footer>
);

export default Footer;
