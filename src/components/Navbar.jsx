import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Cog } from "lucide-react";
import { NAV_LINKS, BUSINESS } from "@/data/business";
import { scrollToId } from "@/lib/scroll";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const go = (href) => {
    setOpen(false);
    scrollToId(href);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
      <nav className="max-w-7xl mx-auto px-5 lg:px-8 h-[72px] flex items-center justify-between">
        <button
          data-testid="nav-logo"
          onClick={() => go("#home")}
          className="flex items-center gap-2.5 group"
          aria-label="OM Engineering Works home"
        >
          <span className="w-10 h-10 rounded-lg bg-brand-blue flex items-center justify-center transition-transform duration-300 group-hover:rotate-90">
            <Cog className="w-5 h-5 text-white" />
          </span>
          <span className="font-heading font-bold text-brand-blue text-lg leading-none tracking-tight">
            OM ENGINEERING
            <span className="block text-[10px] font-semibold tracking-[0.3em] text-brand-orange">
              WORKS
            </span>
          </span>
        </button>

        <ul className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <button
                data-testid={`nav-link-${l.label.toLowerCase().replace(" ", "-")}`}
                onClick={() => go(l.href)}
                className="relative text-sm font-medium text-brand-steel hover:text-brand-blue transition-colors duration-200 py-1 after:absolute after:left-0 after:-bottom-0.5 after:h-0.5 after:w-0 after:bg-brand-orange after:transition-[width] after:duration-300 hover:after:w-full"
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <a
            data-testid="nav-call-button"
            href={`tel:${BUSINESS.phoneIntl}`}
            className="inline-flex items-center gap-2 rounded-lg bg-brand-orange px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-brand-orangedark"
          >
            <Phone className="w-4 h-4" />
            {BUSINESS.phone}
          </a>
        </div>

        <button
          data-testid="nav-mobile-menu-button"
          className="lg:hidden p-2 text-brand-blue"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden bg-white border-t border-gray-100"
          >
            <ul className="px-5 py-4 space-y-1">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <button
                    data-testid={`nav-mobile-link-${l.label.toLowerCase().replace(" ", "-")}`}
                    onClick={() => go(l.href)}
                    className="w-full text-left px-3 py-3 rounded-lg text-base font-medium text-brand-blue hover:bg-gray-50 transition-colors duration-200"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
              <li className="pt-2">
                <a
                  data-testid="nav-mobile-call-button"
                  href={`tel:${BUSINESS.phoneIntl}`}
                  className="flex items-center justify-center gap-2 rounded-lg bg-brand-orange px-5 py-3 text-sm font-semibold text-white"
                >
                  <Phone className="w-4 h-4" />
                  Call {BUSINESS.phone}
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
