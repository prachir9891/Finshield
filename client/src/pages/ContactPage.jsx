import { useState } from "react";
import { Phone, MapPin, MessageCircle, Send, CheckCircle2 } from "lucide-react";
import { api } from "../lib/api";

const PRODUCT_OPTIONS = [
  "Android Keys",
  "iPhone Keys",
  "Android TV Locker",
  "EV Scooter Locker",
  "Google DLC Keys",
  "White-Label Suite"
];

const VOLUME_OPTIONS = [
  "Under 50 keys",
  "50-200 keys",
  "200-1000 keys",
  "White-label 1000+"
];

export function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    business: "",
    phone: "",
    product: "Android Keys",
    monthlyVolume: "50-200 keys",
    message: ""
  });
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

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
    <main className="section-gut py-12 lg:py-16 bg-[#fef8ec] text-navy">
      <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-8 lg:gap-12 items-start">
        <div>
          <span className="inline-block rounded-full bg-amber-200/70 px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.18em] text-amber-deep">
            Contact &amp; Onboarding
          </span>
          <h1 className="mt-3 text-[clamp(30px,4vw,52px)] font-extrabold leading-[1.04]">
            Start issuing EMI keys today.
          </h1>
          <p className="mt-3 text-base sm:text-lg text-slate-600">
            Tell us which devices you finance and we will set up a live walkthrough plus trial keys.
          </p>

          <div className="mt-6 space-y-3">
            <a
              href="tel:+918882653043"
              className="flex items-center gap-4 rounded-2xl border border-amber-200 bg-white p-4 hover:border-navy transition shadow-sm"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-amber-warm shrink-0">
                <Phone className="w-5 h-5" />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Call Sales</p>
                <p className="text-lg sm:text-xl font-extrabold text-navy">+91 88826 53043</p>
              </div>
            </a>

            <div className="flex items-center gap-4 rounded-2xl border border-amber-200 bg-white p-4 shadow-sm">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-sky-300 shrink-0">
                <MessageCircle className="w-5 h-5" />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Onboarding Time</p>
                <p className="text-base sm:text-lg font-extrabold text-navy">Same-day key activation</p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-amber-200 bg-white p-4 shadow-sm">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-white shrink-0">
                <MapPin className="w-5 h-5" />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Headquarters</p>
                <p className="text-base sm:text-lg font-extrabold text-navy">Noida, Uttar Pradesh, India</p>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-amber-200 bg-white p-4 sm:p-7 shadow-device">
          {done ? (
            <div className="py-12 text-center space-y-4">
              <CheckCircle2 className="w-14 h-14 text-royal mx-auto" />
              <h2 className="text-3xl font-extrabold">Inquiry Received</h2>
              <p className="text-slate-600 max-w-sm mx-auto">
                Our onboarding specialist will call you shortly with your trial key pack details.
              </p>
              <button
                type="button"
                onClick={() => setDone(false)}
                className="cta-dark inline-flex h-11 items-center rounded-xl px-6 font-bold"
              >
                Send another inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="text-2xl font-extrabold">Request Keys or Demo</h2>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Select Product
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {PRODUCT_OPTIONS.map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setForm({ ...form, product: p })}
                      aria-pressed={form.product === p}
                      className={`rounded-full px-3 py-2.5 text-xs font-bold transition ${
                        form.product === p
                          ? "bg-navy text-white shadow"
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  required
                  aria-label="Your name"
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your Name *"
                  className="rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-navy placeholder:text-slate-400 focus:border-royal focus:outline-none"
                />
                <input
                  required
                  type="tel"
                  aria-label="Phone or WhatsApp"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="Phone / WhatsApp *"
                  className="rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-navy placeholder:text-slate-400 focus:border-royal focus:outline-none"
                />
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Monthly Volume
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {VOLUME_OPTIONS.map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setForm({ ...form, monthlyVolume: v })}
                      aria-pressed={form.monthlyVolume === v}
                      className={`rounded-xl px-2.5 py-2 min-h-11 text-xs font-bold transition ${
                        form.monthlyVolume === v
                          ? "bg-navy text-white shadow"
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      }`}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>

              <input
                aria-label="Shop, distributor or NBFC name"
                autoComplete="organization"
                value={form.business}
                onChange={(e) => setForm({ ...form, business: e.target.value })}
                placeholder="Shop / Distributor / NBFC Name"
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-navy placeholder:text-slate-400 focus:border-royal focus:outline-none"
              />
              <textarea
                aria-label="Devices you sell on EMI"
                rows={3}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell us what devices you sell on EMI"
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-navy placeholder:text-slate-400 focus:border-royal focus:outline-none"
              />
              {error && <p className="text-sm text-red-600">{error}</p>}
              <button
                type="submit"
                disabled={submitting}
                className="cta-dark w-full h-12 rounded-xl font-bold inline-flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>{submitting ? "Sending..." : "Submit Request"}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
