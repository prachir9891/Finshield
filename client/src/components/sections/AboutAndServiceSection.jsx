import { useState } from "react";
import { Link } from "react-router-dom";
import { Smartphone, Tv, Zap, ShieldCheck, Layers, ArrowRight } from "lucide-react";
import { KeyholeIcon } from "../BrandMark";

const ABOUT_PILLS = [
  { icon: Layers, label: "Custom development", stat: "7-day branded launch" },
  { icon: ShieldCheck, label: "Unlimited keys", stat: "Scale to 100k+ devices" },
  { icon: Smartphone, label: "Multi-device support", stat: "Android · iOS · TV · EV" },
  { icon: Zap, label: "Secure and scalable", stat: "0.8s cloud lock command" }
];

const SERVICE_CARDS = [
  {
    slug: "android-emi-locker",
    title: "Android EMI Locker App Development",
    tag: "Android APK + Panel",
    icon: Smartphone
  },
  {
    slug: "iphone-emi-locker",
    title: "iPhone EMI Locker App Development",
    tag: "iOS Supervised MDM",
    icon: Smartphone
  },
  {
    slug: "android-tv-locker",
    title: "Android TV Locker App Development",
    tag: "Smart TV OS",
    icon: Tv
  },
  {
    slug: "ev-scooter-locker",
    title: "EV & Electric Scooter Locker App Development",
    tag: "IoT Telematics",
    icon: Zap
  }
];

export function AboutAndServiceSection({ onOpenContact }) {
  const [focusNode, setFocusNode] = useState("Android");

  return (
    <>
      {/* About Visual Band — Clean White */}
      <section
        id="about"
        className="section-gut py-14 lg:py-20 bg-white text-navy border-b border-slate-200"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10 lg:gap-14">
          {/* Interactive Multi-Device Ecosystem Graphic */}
          <div className="relative flex items-center justify-center">
            <div className="relative w-full max-w-[360px] sm:max-w-[400px] aspect-square rounded-[32px] border border-indigo-100 bg-gradient-to-br from-indigo-50 via-white to-sky-50 p-6 sm:p-8 flex items-center justify-center shadow-device overflow-hidden">
              <div className="absolute inset-0 opacity-35 bg-[radial-gradient(#4f46e5_1px,transparent_1px)] [background-size:22px_22px]" />

              <div className="relative h-48 w-48 sm:h-56 sm:w-56 rounded-full border border-dashed border-indigo-300 flex items-center justify-center">
                <div className="h-32 w-32 sm:h-36 sm:w-36 rounded-full border border-indigo-200 flex items-center justify-center bg-navy text-white shadow-xl px-3 text-center">
                  <div>
                    <ShieldCheck className="w-8 h-8 sm:w-9 sm:h-9 text-amber-warm mx-auto" />
                    <span className="mt-1 block text-[11px] sm:text-xs font-extrabold uppercase tracking-widest text-white">
                      {focusNode} Hub
                    </span>
                  </div>
                </div>

                {/* Clickable Satellite device nodes */}
                <button
                  type="button"
                  onClick={() => setFocusNode("Android")}
                  className={`absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-xl px-2.5 py-1.5 sm:px-3 sm:py-2 text-[11px] sm:text-xs font-extrabold shadow-lg flex items-center gap-1.5 transition ${
                    focusNode === "Android"
                      ? "bg-navy text-amber-warm scale-[1.04]"
                      : "bg-slate-800 text-white hover:bg-navy"
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" /> Android
                </button>
                <button
                  type="button"
                  onClick={() => setFocusNode("Smart TV")}
                  className={`absolute top-1/2 -right-3 sm:-right-5 -translate-y-1/2 rounded-xl px-2.5 py-1.5 sm:px-3 sm:py-2 text-[11px] sm:text-xs font-extrabold shadow-lg flex items-center gap-1.5 transition ${
                    focusNode === "Smart TV"
                      ? "bg-navy text-amber-warm scale-[1.04]"
                      : "bg-slate-800 text-white hover:bg-navy"
                  }`}
                >
                  <Tv className="w-3.5 h-3.5" /> Smart TV
                </button>
                <button
                  type="button"
                  onClick={() => setFocusNode("EV Scooter")}
                  className={`absolute -bottom-3.5 left-1/2 -translate-x-1/2 rounded-xl px-2.5 py-1.5 sm:px-3 sm:py-2 text-[11px] sm:text-xs font-extrabold shadow-lg flex items-center gap-1.5 transition whitespace-nowrap ${
                    focusNode === "EV Scooter"
                      ? "bg-navy text-amber-warm scale-[1.04]"
                      : "bg-slate-800 text-white hover:bg-navy"
                  }`}
                >
                  <Zap className="w-3.5 h-3.5" /> EV Scooter
                </button>
                <button
                  type="button"
                  onClick={() => setFocusNode("iPhone")}
                  className={`absolute top-1/2 -left-3 sm:-left-5 -translate-y-1/2 rounded-xl px-2.5 py-1.5 sm:px-3 sm:py-2 text-[11px] sm:text-xs font-extrabold shadow-lg flex items-center gap-1.5 transition ${
                    focusNode === "iPhone"
                      ? "bg-navy text-amber-warm scale-[1.04]"
                      : "bg-slate-800 text-white hover:bg-navy"
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" /> iPhone
                </button>
              </div>
            </div>
          </div>

          {/* Right concise copy */}
          <div>
            <span className="inline-block rounded-full bg-indigo-100 px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.18em] text-royal">
              About FinShield
            </span>
            <h2 className="mt-3 text-[clamp(28px,3.6vw,48px)] font-extrabold leading-[1.04]">
              We help shops, distributors and finance companies sell on EMI with less risk.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
              Give the product today and collect every monthly payment with confidence. Remind customers automatically, lock overdue devices, and unlock on payment across phones, TVs, and EVs.
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {ABOUT_PILLS.map((pill) => {
                const Icon = pill.icon;
                return (
                  <div
                    key={pill.label}
                    className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-navy text-amber-warm shrink-0">
                      <Icon className="w-4 h-4" />
                    </span>
                    <div>
                      <span className="block text-sm font-bold text-navy">{pill.label}</span>
                      <span className="block text-xs text-royal font-semibold mt-0.5">{pill.stat}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenContact("Live Demo")}
                className="cta-dark inline-flex h-12 items-center gap-2 rounded-[10px] pl-3.5 pr-5 py-2.5 text-base font-bold"
              >
                <KeyholeIcon className="w-5 h-5" />
                <span>Contact Us</span>
              </button>
              <Link
                to="/about"
                className="inline-flex h-12 items-center gap-1.5 rounded-[10px] bg-navy/90 px-5 py-2.5 text-sm sm:text-base font-bold text-white hover:bg-navy transition"
              >
                <span>Read more about us</span>
                <ArrowRight className="w-4 h-4 text-amber-warm" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* White-label App Development Section — Soft Sky Mist */}
      <section
        id="app-development"
        className="section-gut py-14 lg:py-20 bg-[#f0f9ff] text-navy border-b border-sky-200/80"
      >
        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] items-center gap-10">
          <div>
            <span className="inline-block rounded-full bg-sky-100 px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.18em] text-sky-700">
              White-Label Service
            </span>
            <h2 className="mt-3 text-[clamp(28px,3.6vw,48px)] font-extrabold leading-[1.04]">
              EMI locker app development service
            </h2>
            <p className="mt-4 max-w-xl text-base sm:text-lg text-slate-600">
              Want your own EMI locker app? We build the customer app and team control panel with your brand name, your logo, and your EMI workflow.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onOpenContact("White-Label Suite")}
                className="cta-dark inline-flex h-12 items-center gap-2 rounded-[10px] pl-3.5 pr-5 py-2.5 text-base font-bold"
              >
                <KeyholeIcon className="w-5 h-5" />
                <span>Build your own app</span>
              </button>
              <Link
                to="/services/emi-locker-app-development"
                className="inline-flex h-12 items-center gap-2 rounded-[10px] bg-navy px-5 py-2.5 text-sm sm:text-base font-extrabold text-white hover:bg-navy-2 transition"
              >
                <span>Explore White-Label Services</span>
                <ArrowRight className="w-4 h-4 text-amber-warm" />
              </Link>
            </div>
          </div>

          <div className="rounded-3xl bg-navy p-3.5 sm:p-6 text-white shadow-device border border-slate-700">
            <div className="flex flex-wrap gap-2 items-center justify-between pb-3.5 border-b border-white/10">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-amber-warm" />
                <span className="h-2.5 w-2.5 rounded-full bg-sky-400" />
                <span className="text-xs font-bold uppercase tracking-widest text-slate-300 ml-1">
                  YourBrand Locker Suite
                </span>
              </div>
              <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-bold text-sky-300">
                White-Label
              </span>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-1.5 sm:gap-3 text-center">
              <div className="rounded-xl bg-white/5 px-1 py-3 sm:px-3">
                <p className="text-lg sm:text-2xl font-extrabold text-sky-300">12.4k</p>
                <p className="text-[11px] text-slate-300">Active Keys</p>
              </div>
              <div className="rounded-xl bg-white/5 px-1 py-3 sm:px-3">
                <p className="text-lg sm:text-2xl font-extrabold text-emerald-300">97.8%</p>
                <p className="text-[11px] text-slate-300">On-Time EMI</p>
              </div>
              <div className="rounded-xl bg-white/5 px-1 py-3 sm:px-3">
                <p className="text-lg sm:text-2xl font-extrabold text-amber-warm">0.8s</p>
                <p className="text-[11px] text-slate-300">Lock Speed</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SERVICE_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.slug}
                to={`/services/${card.slug}`}
                className="group rounded-2xl bg-white p-5 border border-sky-200 hover:border-navy hover:shadow-md transition flex flex-col justify-between gap-4"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-white group-hover:bg-royal transition">
                    <Icon className="w-5 h-5" />
                  </span>
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-royal">
                    {card.tag}
                  </span>
                </div>
                <div className="flex items-end justify-between gap-2">
                  <h3 className="text-base font-extrabold text-navy leading-snug">{card.title}</h3>
                  <ArrowRight className="w-4 h-4 text-navy shrink-0 group-hover:translate-x-1 transition" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}
