import { Cog, Phone, Mail, MapPin } from "lucide-react";
import { BUSINESS, NAV_LINKS, SERVICES, OWNERS } from "@/data/business";
import { scrollToId } from "@/lib/scroll";

const Footer = () => (
  <footer className="bg-brand-blue text-white">
    <div className="max-w-7xl mx-auto px-5 lg:px-8 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
      <div>
        <div className="flex items-center gap-2.5 mb-5">
          <span className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center">
            <Cog className="w-5 h-5 text-brand-orange" />
          </span>
          <span className="font-heading font-bold text-lg leading-none">
            OM ENGINEERING
            <span className="block text-[10px] font-semibold tracking-[0.3em] text-brand-orange">WORKS</span>
          </span>
        </div>
        <p className="text-sm leading-relaxed text-white/70">
          Precision machining, fabrication and custom mechanical engineering from
          HSIIDC Rai, Sonipat.
        </p>
      </div>

      <div>
        <h4 className="font-heading font-semibold text-sm uppercase tracking-widest text-brand-orange mb-5">Quick Links</h4>
        <ul className="space-y-2.5">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <button
                data-testid={`footer-link-${l.label.toLowerCase().replace(" ", "-")}`}
                onClick={() => scrollToId(l.href)}
                className="text-sm text-white/70 hover:text-white transition-colors duration-200"
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h4 className="font-heading font-semibold text-sm uppercase tracking-widest text-brand-orange mb-5">Services</h4>
        <ul className="space-y-2.5">
          {SERVICES.slice(0, 6).map((s) => (
            <li key={s.name}>
              <button
                data-testid={`footer-service-${s.name.toLowerCase().replace(/[^a-z]+/g, "-")}`}
                onClick={() => scrollToId("#services")}
                className="text-sm text-white/70 hover:text-white transition-colors duration-200 text-left"
              >
                {s.name}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h4 className="font-heading font-semibold text-sm uppercase tracking-widest text-brand-orange mb-5">Contact</h4>
        <ul className="space-y-3.5 text-sm text-white/70">
          {OWNERS.map((o) => (
            <li key={o.phone}>
              <a data-testid={`footer-phone-${o.phone}`} href={`tel:${o.phoneIntl}`} className="flex items-center gap-2.5 hover:text-white transition-colors duration-200">
                <Phone className="w-4 h-4 text-brand-orange shrink-0" /> {o.name} — {o.phone}
              </a>
            </li>
          ))}
          <li>
            <a data-testid="footer-email-link" href={`mailto:${BUSINESS.email}`} className="flex items-center gap-2.5 hover:text-white transition-colors duration-200 break-all">
              <Mail className="w-4 h-4 text-brand-orange shrink-0" /> {BUSINESS.email}
            </a>
          </li>
          <li className="flex items-start gap-2.5">
            <MapPin className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
            <span>{BUSINESS.address}</span>
          </li>
        </ul>
      </div>
    </div>

    <div className="border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2">
        <p data-testid="footer-copyright" className="text-xs text-white/60">
          © 2026 OM Engineering Works. All Rights Reserved.
        </p>
        <p className="text-xs text-white/60">
          GST: {BUSINESS.gst} · Udyam: {BUSINESS.udyam} ·{" "}
          <a data-testid="footer-admin-link" href="/admin" className="hover:text-white transition-colors duration-200">
            Admin Login
          </a>
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
