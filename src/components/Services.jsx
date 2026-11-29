import Reveal, { SectionTag } from "@/components/Reveal";
import { SERVICES } from "@/data/business";
import { scrollToId } from "@/lib/scroll";

const Services = () => (
  <section id="services" className="py-24 lg:py-32 bg-gray-50">
    <div className="max-w-7xl mx-auto px-5 lg:px-8">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
        <Reveal>
          <SectionTag number="02" label="Our Services" />
          <h2 className="font-heading font-extrabold tracking-tight text-brand-blue text-3xl sm:text-4xl lg:text-5xl leading-tight">
            Machining & manufacturing,
            <br className="hidden sm:block" /> done right
          </h2>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="text-base text-brand-steel max-w-md leading-relaxed">
            Eight core capabilities under one roof — send us your drawing and we
            handle the rest.
          </p>
        </Reveal>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {SERVICES.map((s, i) => (
          <Reveal key={s.name} delay={(i % 4) * 0.08} className="h-full">
            <button
              data-testid={`service-card-${i}`}
              onClick={() => scrollToId("#contact")}
              className="group h-full w-full text-left flex flex-col rounded-2xl bg-white border border-gray-100 p-7 shadow-sm transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-orange-500/10 hover:border-brand-orange/40"
            >
              <span className="w-12 h-12 rounded-xl bg-brand-blue/5 text-brand-blue flex items-center justify-center transition-colors duration-300 group-hover:bg-brand-orange group-hover:text-white">
                <s.icon className="w-6 h-6" strokeWidth={1.8} />
              </span>
              <h3 className="mt-5 font-heading font-bold text-lg text-brand-blue leading-snug">
                {s.name}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-brand-steel flex-1">
                {s.desc}
              </p>
              <span className="mt-5 text-xs font-semibold uppercase tracking-widest text-brand-orange opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                Request Quote →
              </span>
            </button>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
