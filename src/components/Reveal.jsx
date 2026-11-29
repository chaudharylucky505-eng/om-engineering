import { motion } from "framer-motion";

const Reveal = ({ children, delay = 0, y = 24, className = "" }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
);

export const SectionTag = ({ number, label }) => (
  <div className="flex items-center gap-3 mb-4">
    <span className="font-heading text-sm font-bold text-brand-orange tracking-widest">
      {number}
    </span>
    <span className="h-px w-10 bg-brand-orange" />
    <span className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-steel">
      {label}
    </span>
  </div>
);

export default Reveal;
