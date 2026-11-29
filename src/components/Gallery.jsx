import Reveal, { SectionTag } from "@/components/Reveal";
import { IMAGES } from "@/data/business";

const ITEMS = [
  { src: IMAGES.hero, label: "CNC Machining", span: "md:col-span-2 md:row-span-2", h: "h-64 md:h-full" },
  { src: IMAGES.sparks, label: "Precision Cutting", span: "", h: "h-64" },
  { src: IMAGES.gears, label: "Gear Manufacturing", span: "", h: "h-64" },
  { src: IMAGES.welding, label: "Fabrication & Welding", span: "md:col-span-2", h: "h-64" },
  { src: IMAGES.steel, label: "Steel Assembly", span: "", h: "h-64" },
];

const Gallery = () => (
  <section id="gallery" className="py-24 lg:py-32 bg-white">
    <div className="max-w-7xl mx-auto px-5 lg:px-8">
      <Reveal>
        <SectionTag number="05" label="Gallery" />
        <h2 className="font-heading font-extrabold tracking-tight text-brand-blue text-3xl sm:text-4xl lg:text-5xl leading-tight mb-14">
          Inside the <span className="text-brand-orange">workshop</span>
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-[minmax(0,1fr)] gap-5">
        {ITEMS.map((item, i) => (
          <Reveal key={item.label} delay={i * 0.08} className={item.span}>
            <figure
              data-testid={`gallery-item-${i}`}
              className={`group relative overflow-hidden rounded-2xl ${item.h} min-h-[16rem] shadow-sm`}
            >
              <img
                src={item.src}
                alt={item.label}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 via-brand-navy/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <figcaption className="absolute bottom-0 left-0 right-0 p-5 translate-y-4 opacity-0 transition-[transform,opacity] duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                <span className="inline-block rounded-md bg-brand-orange px-3 py-1.5 text-xs font-semibold text-white">
                  {item.label}
                </span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
      <Reveal delay={0.2}>
        <p className="mt-6 text-xs text-brand-steel/70">
          * Representative imagery — visit the workshop at HSIIDC Rai to see our machines in action.
        </p>
      </Reveal>
    </div>
  </section>
);

export default Gallery;
