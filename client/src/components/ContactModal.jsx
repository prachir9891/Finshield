import { useState, useEffect, useRef } from "react";
import { X, CheckCircle2, Send } from "lucide-react";
import { api } from "../lib/api";

const PRODUCT_OPTIONS = [
  "Android Keys",
  "iPhone Keys",
  "Android TV Locker",
  "EV Scooter Locker",
  "Google DLC Keys",
  "White-Label Suite",
  "Live Demo"
];

const VOLUME_OPTIONS = [
  "Under 50 keys",
  "50-200 keys",
  "200-1000 keys",
  "White-label 1000+"
];

export function ContactModal({ open, defaultProduct, onClose }) {
  const [form, setForm] = useState({
    name: "",
    business: "",
    phone: "",
    product: defaultProduct || "Android Keys",
    monthlyVolume: "50-200 keys",
    message: ""
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const dialogRef = useRef(null);

  useEffect(() => {
    if (open) {
      setDone(false);
      setError("");
      setForm((prev) => ({ ...prev, product: defaultProduct || "Android Keys" }));
    }
  }, [open, defaultProduct]);

  useEffect(() => {
    if (!open) return;
    const dialog = dialogRef.current;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    return () => {
      dialog.close();
      document.body.style.overflow = overflow;
    };
  }, [open]);

  if (!open) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      await api.createInquiry(form);
      setDone(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="contact-title"
      onCancel={onClose}
      className="contact-panel m-auto w-[calc(100%-2rem)] max-w-lg rounded-3xl bg-white p-0 text-navy shadow-device backdrop:bg-slate-950/70 backdrop:backdrop-blur-sm"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="relative w-full p-4 sm:p-7">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close contact dialog"
          className="absolute right-3 top-3 rounded-full bg-navy p-3 text-white hover:bg-navy-2"
        >
          <X className="w-5 h-5" />
        </button>

        {done ? (
          <div className="py-8 text-center space-y-4">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-indigo-100 text-royal">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <h3 id="contact-title" className="text-2xl sm:text-3xl font-extrabold">Request Saved</h3>
            <p className="text-slate-600 max-w-sm mx-auto">
              Your inquiry for <strong className="text-navy">{form.product}</strong> has been logged. Our onboarding desk will connect shortly.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="cta-dark mt-2 inline-flex h-11 items-center rounded-xl px-6 font-bold"
            >
              Back to site
            </button>
          </div>
        ) : (
          <>
            <div className="pr-12">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-royal">Instant Onboarding</p>
              <h3 id="contact-title" className="mt-1 text-2xl sm:text-3xl leading-tight font-extrabold text-navy">Get Keys or Book Live Demo</h3>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Select Product
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {PRODUCT_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setForm({ ...form, product: opt })}
                      aria-pressed={form.product === opt}
                      className={`rounded-full px-3 py-2.5 text-xs font-bold transition ${
                        form.product === opt
                          ? "bg-navy text-white shadow"
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <input
                  required
                  aria-label="Your name"
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your Name *"
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-navy placeholder:text-slate-400 focus:border-royal focus:outline-none"
                />
                <input
                  required
                  type="tel"
                  aria-label="Phone or WhatsApp"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="Phone / WhatsApp *"
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-navy placeholder:text-slate-400 focus:border-royal focus:outline-none"
                />
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Monthly Volume
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                  {VOLUME_OPTIONS.map((vol) => (
                    <button
                      key={vol}
                      type="button"
                      onClick={() => setForm({ ...form, monthlyVolume: vol })}
                      aria-pressed={form.monthlyVolume === vol}
                      className={`rounded-xl px-2.5 py-2 min-h-11 text-xs font-bold transition ${
                        form.monthlyVolume === vol
                          ? "bg-navy text-white shadow"
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      }`}
                    >
                      {vol}
                    </button>
                  ))}
                </div>
              </div>

              <input
                aria-label="Shop or finance company name"
                autoComplete="organization"
                value={form.business}
                onChange={(e) => setForm({ ...form, business: e.target.value })}
                placeholder="Shop / Finance Company Name"
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-navy placeholder:text-slate-400 focus:border-royal focus:outline-none"
              />

              <textarea
                aria-label="Note"
                rows={2}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Note (optional)"
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-navy placeholder:text-slate-400 focus:border-royal focus:outline-none"
              />

              {error && (
                <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="cta-dark w-full h-12 rounded-xl font-bold inline-flex items-center justify-center gap-2 disabled:opacity-60"
              >
                <Send className="w-4 h-4" />
                <span>{submitting ? "Submitting..." : "Send Request"}</span>
              </button>
            </form>
          </>
        )}
      </div>
    </dialog>
  );
}
