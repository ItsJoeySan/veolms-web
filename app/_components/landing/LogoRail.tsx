export function LogoRail() {
  const logos = [
    { name: "TechCrunch", color: "#0a9e01" },
    { name: "Wired", color: "#000000" },
    { name: "Product Hunt", color: "#da552f" },
    { name: "Forbes", color: "#1a1a1a" },
    { name: "BBC", color: "#000000" },
    { name: "CNBC", color: "#005594" },
  ];

  return (
    <section className="max-w-[1200px] mx-auto px-6 md:px-10 py-16 md:py-24">
      <span className="text-eyebrow font-[500] text-graphite uppercase tracking-[0.1em] block mb-12">
        As featured in
      </span>
      <div className="flex flex-wrap items-center gap-x-16 gap-y-8">
        {logos.map((logo) => (
          <div
            key={logo.name}
            className="text-body-lg font-[500] text-deep-violet hover:text-graphite transition-colors select-none"
          >
            {logo.name}
          </div>
        ))}
      </div>
    </section>
  );
}
