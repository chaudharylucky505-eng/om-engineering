import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Phone, ArrowRight, BadgeCheck, ShieldCheck } from "lucide-react";
import { BUSINESS, IMAGES } from "@/data/business";
import { scrollToId } from "@/lib/scroll";

const lines = ["Precision", "Engineering", "Solutions"];

const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], [0, 80]);

  return (
    <section id="home" ref={ref} className="relative overflow-hidden blueprint-grid pt-[72px]">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 pt-14 lg:pt-24 pb-20 lg:pb-28 grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        <div className="lg:col-span-7 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="inline-flex items-center gap-2 rounded-full border border-brand-blue/15 bg-white px-4 py-1.5 mb-8 shadow-sm"
          >
            <span className="w-2 h-2 rounded-full bg-brand-orange animate-pulse" />
            <span className="text-xs font-semibold tracking-wide text-brand-blue">
              HSIIDC Rai, Sonipat — Since decades of trusted job-work
            </span>
          </motion.div>

          <h1 className="font-heading font-black tracking-tighter text-brand-blue text-5xl sm:text-6xl lg:text-7xl leading-[1.02]">
            {lines.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.25 + i * 0.14, ease: [0.22, 1, 0.36, 1] }}
                >
                  {i === 2 ? (
                    <>
                      Solutions<span className="text-brand-orange">.</span>
                    </>
                  ) : (
                    line
                  )}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.8 }}
            className="mt-7 max-w-xl text-base md:text-lg leading-relaxed text-brand-steel"
          >
            OM Engineering Works delivers high-quality machining, fabrication, CNC
            turning, gear manufacturing, and custom mechanical engineering services
            with precision and reliability.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.95 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              data-testid="hero-call-now-button"
              href={`tel:${BUSINESS.phoneIntl}`}
              className="inline-flex items-center gap-2 rounded-lg bg-brand-orange px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-orange-500/25 transition-transform duration-200 hover:-translate-y-0.5 active:scale-95"
            >
              <Phone className="w-5 h-5" />
              Call Now
            </a>
            <button
              data-testid="hero-get-quote-button"
              onClick={() => scrollToId("#contact")}
              className="inline-flex items-center gap-2 rounded-lg border-2 border-brand-blue px-7 py-3 text-base font-semibold text-brand-blue transition-colors duration-200 hover:bg-brand-blue hover:text-white active:scale-95"
            >
              Get a Quote
              <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.15 }}
            className="mt-10 flex flex-wrap gap-x-6 gap-y-2"
          >
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-steel">
              <BadgeCheck className="w-4 h-4 text-brand-orange" />
              GST: {BUSINESS.gst}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-steel">
              <ShieldCheck className="w-4 h-4 text-brand-orange" />
              Udyam: {BUSINESS.udyam}
            </span>
          </motion.div>
        </div>

        <div className="lg:col-span-5 relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="absolute -top-5 -right-5 w-full h-full rounded-2xl border-2 border-brand-orange/40" />
            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-brand-blue/20">
              <motion.img
                data-testid="hero-image"
                src={IMAGES.hero}
                alt="High precision CNC machining at OM Engineering Works"
                style={{ y: imgY, scale: 1.15 }}
                className="w-full h-[340px] sm:h-[440px] lg:h-[520px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/50 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-white/95 backdrop-blur px-5 py-4 flex items-center justify-between shadow-lg">
                <div>
                  <p className="font-heading font-bold text-brand-blue text-2xl leading-none">8+</p>
                  <p className="text-xs text-brand-steel mt-1">Machining Services</p>
                </div>
                <div className="h-10 w-px bg-gray-200" />
                <div>
                  <p className="font-heading font-bold text-brand-blue text-2xl leading-none">100%</p>
                  <p className="text-xs text-brand-steel mt-1">Quality Checked</p>
                </div>
                <div className="h-10 w-px bg-gray-200" />
                <div>
                  <p className="font-heading font-bold text-brand-orange text-2xl leading-none">On-Time</p>
                  <p className="text-xs text-brand-steel mt-1">Delivery Promise</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
