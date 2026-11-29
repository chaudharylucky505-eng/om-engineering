import Reveal, { SectionTag } from "@/components/Reveal";
import { Users, Crosshair, Clock, IndianRupee } from "lucide-react";

const FEATURES = [
  {
    icon: Users,
    title: "Experienced Team",
    desc: "Skilled machinists and fabricators with decades of hands-on workshop experience.",
  },
  {
    icon: Crosshair,
    title: "Precision Manufacturing",
    desc: "Tight tolerances and careful inspection on every single component we machine.",
  },
  {
    icon: Clock,
    title: "Timely Delivery",
    desc: "Committed schedules — your production line never waits on us.",
  },
  {
    icon: IndianRupee,
    title: "Competitive Pricing",
    desc: "Fair, transparent job-work rates without compromising on quality.",
  },
];

const WhyUs = () => (
  <section id="why-us" className="py-24 lg:py-32 bg-brand-navy relative overflow-hidden">
    <div
      className="absolute inset-0 opacity-[0.06]"
      style={{
        backgroundImage:
          "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    />
    <div className="relative max-w-7xl mx-auto px-5 lg:px-8">
      <Reveal>
        <div className="flex items-center gap-3 mb-4">
          <span className="font-heading text-sm font-bold text-brand-orange tracking-widest">04</span>
          <span className="h-px w-10 bg-brand-orange" />
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-white/70">
            Why Choose Us
          </span>
        </div>
        <h2 className="font-heading font-extrabold tracking-tight text-white text-3xl sm:text-4xl lg:text-5xl leading-tight max-w-2xl">
          Why industry trusts
          <span className="text-brand-orange"> OM Engineering</span>
        </h2>
      </Reveal>

      <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {FEATURES.map((f, i) => (
          <Reveal key={f.title} delay={i * 0.1} className="h-full">
            <div
              data-testid={`why-us-card-${i}`}
              className="group h-full rounded-2xl bg-white/[0.06] border border-white/10 backdrop-blur-sm p-7 transition-[transform,background-color,border-color] duration-300 hover:-translate-y-1.5 hover:bg-white/[0.1] hover:border-brand-orange/50"
            >
              <span className="w-12 h-12 rounded-xl bg-brand-orange flex items-center justify-center shadow-lg shadow-orange-500/30">
                <f.icon className="w-6 h-6 text-white" strokeWidth={1.8} />
              </span>
              <h3 className="mt-5 font-heading font-bold text-lg text-white">{f.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-white/70">{f.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default WhyUs;
