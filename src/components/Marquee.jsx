import { SERVICES } from "@/data/business";

const Marquee = () => {
  const items = [...SERVICES, ...SERVICES];
  return (
    <div className="bg-brand-blue py-5 overflow-hidden" aria-hidden="true">
      <div className="flex w-max animate-marquee motion-reduce:animate-none">
        {items.map((s, i) => (
          <span
            key={i}
            className="flex items-center gap-6 px-6 font-heading text-sm font-semibold uppercase tracking-[0.2em] text-white/80 whitespace-nowrap"
          >
            {s.name}
            <span className="text-brand-orange text-lg">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
};

export default Marquee;
