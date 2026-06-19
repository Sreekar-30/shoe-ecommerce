const SectionHeading = ({ eyebrow, title, copy, align = "left" }) => (
  <div className={`space-y-3 ${align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-2xl"}`}>
    {eyebrow && <p className="text-xs uppercase tracking-[0.45em] text-white/60">{eyebrow}</p>}
    <h2 className="font-display text-4xl font-semibold text-white md:text-5xl">{title}</h2>
    {copy && <p className="text-base leading-7 text-slate-300">{copy}</p>}
  </div>
);

export default SectionHeading;
