import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import Reveal, { SectionTag } from "@/components/Reveal";
import { BUSINESS, SERVICES, OWNERS } from "@/data/business";
import { Phone, Mail, MapPin, User, FileText, Send, Loader2 } from "lucide-react";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const INFO = [
  ...OWNERS.map((o, i) => ({
    icon: User,
    label: "Owner",
    value: o.name,
    sub: o.phone,
    href: `tel:${o.phoneIntl}`,
    testid: `contact-info-owner-${i + 1}`,
  })),
  { icon: Mail, label: "Email", value: BUSINESS.email, href: `mailto:${BUSINESS.email}`, testid: "contact-info-email" },
  { icon: MapPin, label: "Address", value: BUSINESS.address, testid: "contact-info-address", wide: true },
  { icon: FileText, label: "GST No.", value: BUSINESS.gst, testid: "contact-info-gst-no-" },
  { icon: FileText, label: "Udyam Reg.", value: BUSINESS.udyam, testid: "contact-info-udyam-reg-" },
];

const initialForm = { name: "", phone: "", email: "", service: "", message: "" };

const validate = (f) => {
  const errors = {};
  if (f.name.trim().length < 2) errors.name = "Please enter your name";
  if (!/^[0-9+\-\s]{8,15}$/.test(f.phone.trim())) errors.phone = "Enter a valid phone number";
  if (f.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) errors.email = "Enter a valid email";
  if (f.message.trim().length < 5) errors.message = "Please describe your requirement";
  return errors;
};

const Contact = () => {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);

  useEffect(() => {
    const handler = (e) =>
      setForm((f) => ({
        ...f,
        message: `I am interested in "${e.detail.product}". Please share pricing and details.`,
      }));
    window.addEventListener("prefill-enquiry", handler);
    return () => window.removeEventListener("prefill-enquiry", handler);
  }, []);

  const set = (key) => (e) => {
    setForm({ ...form, [key]: e.target.value });
    setErrors({ ...errors, [key]: undefined });
  };

  const submit = async (e) => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setSending(true);
    try {
      await axios.post(`${API}/enquiries`, {
        name: form.name.trim(),
        phone: form.phone.trim(),
        email: form.email.trim() || null,
        service: form.service || null,
        message: form.message.trim(),
      });
      toast.success("Enquiry sent! We will call you back shortly.");
      setForm(initialForm);
    } catch {
      toast.error("Could not send enquiry. Please call us directly.");
    } finally {
      setSending(false);
    }
  };

  const inputCls = (err) =>
    `w-full rounded-lg border bg-white px-4 py-3 text-sm text-brand-blue placeholder:text-gray-400 outline-none transition-[border-color,box-shadow] duration-200 focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 ${
      err ? "border-red-400" : "border-gray-200"
    }`;

  return (
    <section id="contact" className="py-24 lg:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <Reveal>
          <SectionTag number="06" label="Contact" />
          <h2 className="font-heading font-extrabold tracking-tight text-brand-blue text-3xl sm:text-4xl lg:text-5xl leading-tight mb-14">
            Let's build your <span className="text-brand-orange">next component</span>
          </h2>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14">
          <div>
            <div className="grid sm:grid-cols-2 gap-4">
              {INFO.map((item, i) => (
                <Reveal key={item.testid} delay={i * 0.06} className={item.wide ? "sm:col-span-2" : ""}>
                  <div className="rounded-xl bg-white border border-gray-100 p-5 shadow-sm h-full">
                    <span className="w-9 h-9 rounded-lg bg-brand-blue/5 text-brand-blue flex items-center justify-center mb-3">
                      <item.icon className="w-[18px] h-[18px]" />
                    </span>
                    <p className="text-[11px] font-semibold uppercase tracking-widest text-brand-steel/70">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        data-testid={item.testid}
                        href={item.href}
                        className="mt-1 block text-sm font-semibold text-brand-blue hover:text-brand-orange transition-colors duration-200 break-all"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p
                        data-testid={item.testid}
                        className="mt-1 text-sm font-semibold text-brand-blue break-words"
                      >
                        {item.value}
                      </p>
                    )}
                    {item.sub && (
                      <p className="mt-0.5 text-xs font-medium text-brand-steel">{item.sub}</p>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.2}>
              <div className="mt-6 rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
                <iframe
                  data-testid="contact-map"
                  title="OM Engineering Works location — HSIIDC Rai, Sonipat"
                  src={BUSINESS.mapEmbed}
                  className="w-full h-64 border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <form
              data-testid="contact-form"
              onSubmit={submit}
              noValidate
              className="rounded-2xl bg-white border border-gray-100 p-7 sm:p-9 shadow-lg shadow-brand-blue/5"
            >
              <h3 className="font-heading font-bold text-xl text-brand-blue">Get a Quote</h3>
              <p className="mt-1.5 text-sm text-brand-steel">
                Share your requirement — we respond within one working day.
              </p>

              <div className="mt-7 grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="cf-name" className="block text-xs font-semibold uppercase tracking-wider text-brand-steel mb-1.5">Name *</label>
                  <input id="cf-name" data-testid="contact-form-name-input" value={form.name} onChange={set("name")} placeholder="Your name" className={inputCls(errors.name)} />
                  {errors.name && <p data-testid="contact-form-name-error" className="mt-1 text-xs text-red-500">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="cf-phone" className="block text-xs font-semibold uppercase tracking-wider text-brand-steel mb-1.5">Phone *</label>
                  <input id="cf-phone" data-testid="contact-form-phone-input" value={form.phone} onChange={set("phone")} placeholder="98765 43210" className={inputCls(errors.phone)} />
                  {errors.phone && <p data-testid="contact-form-phone-error" className="mt-1 text-xs text-red-500">{errors.phone}</p>}
                </div>
                <div>
                  <label htmlFor="cf-email" className="block text-xs font-semibold uppercase tracking-wider text-brand-steel mb-1.5">Email</label>
                  <input id="cf-email" data-testid="contact-form-email-input" type="email" value={form.email} onChange={set("email")} placeholder="you@company.com" className={inputCls(errors.email)} />
                  {errors.email && <p data-testid="contact-form-email-error" className="mt-1 text-xs text-red-500">{errors.email}</p>}
                </div>
                <div>
                  <label htmlFor="cf-service" className="block text-xs font-semibold uppercase tracking-wider text-brand-steel mb-1.5">Service</label>
                  <select id="cf-service" data-testid="contact-form-service-select" value={form.service} onChange={set("service")} className={inputCls(false)}>
                    <option value="">Select a service</option>
                    {SERVICES.map((s) => (
                      <option key={s.name} value={s.name}>{s.name}</option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="cf-message" className="block text-xs font-semibold uppercase tracking-wider text-brand-steel mb-1.5">Requirement *</label>
                  <textarea id="cf-message" data-testid="contact-form-message-input" rows={4} value={form.message} onChange={set("message")} placeholder="Describe the component, quantity, material, drawing details…" className={`${inputCls(errors.message)} resize-none`} />
                  {errors.message && <p data-testid="contact-form-message-error" className="mt-1 text-xs text-red-500">{errors.message}</p>}
                </div>
              </div>

              <button
                data-testid="contact-form-submit-button"
                type="submit"
                disabled={sending}
                className="mt-7 inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-brand-orange px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-orange-500/25 transition-transform duration-200 hover:-translate-y-0.5 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {sending ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
                {sending ? "Sending…" : "Send Enquiry"}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
