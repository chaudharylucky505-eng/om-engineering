import Reveal, { SectionTag } from "@/components/Reveal";
import { IMAGES } from "@/data/business";
import { Factory } from "lucide-react";

const About = () => (
  <section id="about" className="py-24 lg:py-32 bg-white">
    <div className="max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
      <div className="lg:col-span-5 order-2 lg:order-1">
        <Reveal>
          <div className="relative">
            <div className="absolute -bottom-5 -left-5 w-full h-full rounded-2xl bg-brand-blue/5" />
            <img
              data-testid="about-image"
              src={IMAGES.sparks}
              alt="Metal cutting with sparks at the workshop"
              loading="lazy"
              className="relative rounded-2xl w-full h-[320px] lg:h-[420px] object-cover shadow-xl shadow-brand-blue/10"
            />
            <div className="absolute -top-6 -right-4 lg:-right-6 rounded-xl bg-brand-orange text-white px-5 py-4 shadow-lg shadow-orange-500/30">
              <p className="font-heading font-extrabold text-2xl leading-none">Rai</p>
              <p className="text-[11px] tracking-widest uppercase mt-1 text-white/85">Industrial Area</p>
            </div>
          </div>
        </Reveal>
      </div>
      <div className="lg:col-span-7 order-1 lg:order-2">
        <Reveal>
          <SectionTag number="01" label="About Us" />
          <h2 className="font-heading font-extrabold tracking-tight text-brand-blue text-3xl sm:text-4xl lg:text-5xl leading-tight">
            A workshop built on
            <span className="text-brand-orange"> quality workmanship</span>
          </h2>
        </Reveal>
        <Reveal delay={0.15}>
          <p data-testid="about-description" className="mt-6 text-base md:text-lg leading-relaxed text-brand-steel max-w-2xl">
            OM Engineering Works is a trusted mechanical engineering workshop located
            in HSIIDC Rai, Sonipat, Haryana. We specialize in precision machining,
            fabrication, CNC turning, gear manufacturing, and custom mechanical
            engineering solutions. Our focus is quality workmanship, timely delivery,
            and customer satisfaction.
          </p>
        </Reveal>
        <Reveal delay={0.25}>
          <div className="mt-8 flex items-start gap-4 rounded-xl border border-gray-100 bg-gray-50 p-5 max-w-2xl">
            <span className="mt-0.5 w-10 h-10 shrink-0 rounded-lg bg-brand-blue flex items-center justify-center">
              <Factory className="w-5 h-5 text-white" />
            </span>
            <p className="text-sm leading-relaxed text-brand-steel">
              From single-piece job work to repeat production batches — every
              component leaves our floor measured, checked and finished to drawing.
            </p>
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);

export default About;
