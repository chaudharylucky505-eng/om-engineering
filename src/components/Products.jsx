import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal, { SectionTag } from "@/components/Reveal";
import { PRODUCTS } from "@/data/business";
import { scrollToId } from "@/lib/scroll";
import { X, Check, ArrowRight } from "lucide-react";

export const requestProductQuote = (productName) => {
  window.dispatchEvent(new CustomEvent("prefill-enquiry", { detail: { product: productName } }));
  scrollToId("#contact");
};

const Products = () => {
  const [selected, setSelected] = useState(null);

  return (
    <section id="products" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
          <Reveal>
            <SectionTag number="03" label="Our Products" />
            <h2 className="font-heading font-extrabold tracking-tight text-brand-blue text-3xl sm:text-4xl lg:text-5xl leading-tight">
              Industrial Engineering
              <br className="hidden sm:block" /> <span className="text-brand-orange">Components</span>
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="text-base text-brand-steel max-w-md leading-relaxed">
              Rollers, shafts, gears and custom-machined parts — built in our own
              workshop and checked before dispatch.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRODUCTS.map((p, i) => (
            <Reveal key={p.name} delay={(i % 4) * 0.08} className="h-full">
              <article
                data-testid={`product-card-${i}`}
                className="group h-full flex flex-col rounded-2xl bg-white border border-gray-100 shadow-sm overflow-hidden transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-orange-500/10 hover:border-brand-orange/40"
              >
                <div className="aspect-[4/3] bg-gray-50 flex items-center justify-center overflow-hidden border-b border-gray-100">
                  <img
                    src={p.image}
                    alt={p.name}
                    loading="lazy"
                    className="max-w-full max-h-full object-contain transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col flex-1 p-6">
                  <h3 className="font-heading font-bold text-lg text-brand-blue leading-snug">{p.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-steel flex-1">{p.desc}</p>
                  <div className="mt-5 flex gap-2.5">
                    <button
                      data-testid={`product-view-details-${i}`}
                      onClick={() => setSelected(p)}
                      className="flex-1 rounded-lg border-2 border-brand-blue px-3 py-2.5 text-xs font-semibold text-brand-blue transition-colors duration-200 hover:bg-brand-blue hover:text-white active:scale-95"
                    >
                      View Details
                    </button>
                    <button
                      data-testid={`product-get-quote-${i}`}
                      onClick={() => requestProductQuote(p.name)}
                      className="flex-1 inline-flex items-center justify-center gap-1 rounded-lg bg-brand-orange px-3 py-2.5 text-xs font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5 active:scale-95"
                    >
                      Get a Quote <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <div className="mt-10 rounded-2xl bg-brand-navy overflow-hidden grid md:grid-cols-2 items-center">
            <div className="p-8 lg:p-12">
              <h3 className="font-heading font-bold text-white text-2xl leading-tight">
                Complete Conveyor Systems
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/75 max-w-md">
                Beyond components, we design and fabricate full belt conveyor lines —
                frame, rollers, drive and belt — built to your floor layout.
              </p>
              <button
                data-testid="conveyor-banner-quote-button"
                onClick={() => requestProductQuote("Complete Conveyor System")}
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-brand-orange px-6 py-3 text-sm font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5 active:scale-95"
              >
                Get a Quote <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <div className="h-56 md:h-full bg-white/5 flex items-center justify-center p-6">
              <img
                src="/products/conveyor-system.jpeg"
                alt="Complete belt conveyor system fabricated by OM Engineering Works"
                loading="lazy"
                className="max-w-full max-h-full object-contain rounded-lg"
              />
            </div>
          </div>
        </Reveal>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            data-testid="product-details-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] bg-brand-navy/60 backdrop-blur-sm flex items-center justify-center p-5"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.96 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-2xl rounded-2xl bg-white shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={selected.name}
            >
              <div className="relative bg-gray-50 aspect-[16/9] flex items-center justify-center border-b border-gray-100">
                <img src={selected.image} alt={selected.name} className="max-w-full max-h-full object-contain" />
                <button
                  data-testid="product-details-close-button"
                  onClick={() => setSelected(null)}
                  aria-label="Close details"
                  className="absolute top-4 right-4 rounded-full bg-white p-2 text-brand-blue shadow-md hover:bg-gray-100 transition-colors duration-200"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-7 sm:p-9">
                <h3 data-testid="product-details-title" className="font-heading font-bold text-2xl text-brand-blue">
                  {selected.name}
                </h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-brand-steel">{selected.desc}</p>
                <ul className="mt-5 space-y-2.5">
                  {selected.specs.map((s) => (
                    <li key={s} className="flex items-start gap-2.5 text-sm text-brand-steel">
                      <Check className="w-4 h-4 mt-0.5 text-brand-orange shrink-0" />
                      {s}
                    </li>
                  ))}
                </ul>
                <button
                  data-testid="product-details-quote-button"
                  onClick={() => {
                    setSelected(null);
                    requestProductQuote(selected.name);
                  }}
                  className="mt-7 inline-flex items-center gap-2 rounded-lg bg-brand-orange px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-orange-500/25 transition-transform duration-200 hover:-translate-y-0.5 active:scale-95"
                >
                  Get a Quote <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Products;
