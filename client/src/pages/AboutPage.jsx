import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  Smartphone,
  Tv,
  Zap,
  BellRing,
  Lock,
  Unlock,
  QrCode,
  ArrowRight
} from "lucide-react";
import { KeyholeIcon } from "../components/BrandMark";

const AUDIENCES = {
  retailers: {
    label: "Mobile Shops",
    headline: "Sell more phones on EMI without chasing defaults.",
    blueprint: [
      { stage: "Enroll", detail: "Scan counter QR in 30 seconds" },
      { stage: "Remind", detail: "On-screen banner 3 days early" },
      { stage: "Recover", detail: "Instant lock & UPI pay button" }
    ],
    metricA: { val: "30s", lbl: "Counter QR Enroll" },
    metricB: { val: "68%", lbl: "Fewer Late EMIs" }
  },
  distributors: {
    label: "Distributors",
    headline: "Issue bulk keys to sub-dealers from one central pool.",
    blueprint: [
      { stage: "Allocate", detail: "Transfer key packs in 1 click" },
      { stage: "Monitor", detail: "Track regional overdue ratios" },
      { stage: "Control", detail: "Unified brand across 500+ shops" }
    ],
    metricA: { val: "100%", lbl: "Sub-Dealer Visibility" },
    metricB: { val: "0.8s", lbl: "Instant Lock / Release" }
  },
  nbfcs: {
    label: "NBFCs & Finance",
    headline: "Connect loan EMI schedules directly to device status.",
    blueprint: [
      { stage: "Sync", detail: "ERP & loan webhook automation" },
      { stage: "Comply", detail: "Consent logs & emergency SOS" },
      { stage: "Release", detail: "Auto-unlock on final settlement" }
    ],
    metricA: { val: "API", lbl: "Auto Webhook Sync" },
    metricB: { val: "24/7", lbl: "Emergency SOS Active" }
  }
};

const LIFECYCLE = [
  {
    step: "01",
    title: "Enroll at Sale",
    caption: "Scan a QR code or register IMEI in 30 seconds.",
    icon: QrCode
  },
  {
    step: "02",
    title: "Remind Automatically",
    caption: "Show clean payment banners before every due date.",
    icon: BellRing
  },
  {
    step: "03",
    title: "Lock on Default",
    caption: "Pause device access with one click while SOS stays live.",
    icon: Lock
  },
  {
    step: "04",
    title: "Release Forever",
    caption: "Remove every restriction after the final EMI clears.",
    icon: Unlock
  }
];

const PLATFORMS = [
  { name: "Android Keys", to: "/#android-keys", tag: "Phones", icon: Smartphone },
  { name: "iPhone Keys", to: "/#iphone-keys", tag: "Supervised MDM", icon: Smartphone },
  { name: "Android TV Locker", to: "/#android-tv-locker", tag: "Smart TVs", icon: Tv },
  { name: "EV Scooter Locker", to: "/#ev-scooter-locker", tag: "2-Wheelers", icon: Zap },
  { name: "Google DLC Keys", to: "/#google-dlc-keys", tag: "OEM Controller", icon: ShieldCheck }
];

export function AboutPage({ onOpenContact }) {
  const [audienceKey, setAudienceKey] = useState("retailers");
  const audience = AUDIENCES[audienceKey];

  return (
    <main className="bg-[#f8fafc] text-navy">
      {/* Editorial Light Hero + Role Storyboard */}
      <section className="section-gut py-12 lg:py-18 bg-[#eef2ff] border-b border-indigo-200/80">
        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] items-center gap-10">
          <div>
            <span className="inline-block rounded-full bg-indigo-100 px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.18em] text-royal">
              About FinShield
            </span>
            <h1 className="mt-3 text-[clamp(30px,4vw,52px)] font-extrabold leading-[1.03]">
              Zero-guesswork EMI protection for modern retail.
            </h1>

            {/* Dark Audience Tabs */}
            <div className="mt-5 inline-flex flex-wrap gap-1.5 rounded-2xl bg-navy p-1.5 shadow-md">
              {Object.entries(AUDIENCES).map(([key, item]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setAudienceKey(key)}
                  className={`rounded-xl px-3.5 py-2 text-xs sm:text-sm font-extrabold transition ${
                    audienceKey === key
                      ? "bg-white text-navy shadow"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <p className="mt-4 max-w-xl text-base sm:text-lg text-slate-600 leading-relaxed">{audience.headline}</p>

            {/* 3-Card Visual Blueprint */}
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
              {audience.blueprint.map((b) => (
                <div
                  key={b.stage}
                  className="rounded-2xl bg-white border border-indigo-100 p-4 shadow-sm"
                >
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-royal">
                    {b.stage}
                  </span>
                  <p className="mt-1 text-sm font-bold text-navy">{b.detail}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenContact("Live Demo")}
                className="cta-dark inline-flex h-12 items-center gap-2 rounded-[10px] pl-3.5 pr-5 py-2.5 text-base font-bold"
              >
                <KeyholeIcon className="w-5 h-5" />
                <span>Book a Live Demo</span>
              </button>
              <Link
                to="/services/emi-locker-app-development"
                className="inline-flex h-12 items-center gap-2 rounded-[10px] bg-navy/90 px-4 py-2.5 text-sm sm:text-base font-bold text-white hover:bg-navy transition"
              >
                <span>White-Label App Development</span>
                <ArrowRight className="w-4 h-4 text-amber-warm" />
              </Link>
            </div>
          </div>

          {/* Visual KPI Grid */}
          <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
            <div className="rounded-2xl border border-indigo-100 bg-white p-5 shadow-sm">
              <p className="text-3xl sm:text-4xl font-extrabold text-royal">{audience.metricA.val}</p>
              <p className="mt-1.5 text-xs sm:text-sm font-bold text-slate-600">{audience.metricA.lbl}</p>
            </div>
            <div className="rounded-2xl border border-indigo-100 bg-navy p-5 text-white shadow-device">
              <p className="text-3xl sm:text-4xl font-extrabold text-amber-warm">
                {audience.metricB.val}
              </p>
              <p className="mt-1.5 text-xs sm:text-sm font-bold text-slate-300">{audience.metricB.lbl}</p>
            </div>
            <div className="rounded-2xl border border-indigo-100 bg-white p-5 shadow-sm">
              <p className="text-3xl sm:text-4xl font-extrabold text-navy">5</p>
              <p className="mt-1.5 text-xs sm:text-sm font-bold text-slate-600">Device Ecosystems</p>
            </div>
            <div className="rounded-2xl border border-indigo-100 bg-white p-5 shadow-sm">
              <p className="text-3xl sm:text-4xl font-extrabold text-royal">100%</p>
              <p className="mt-1.5 text-xs sm:text-sm font-bold text-slate-600">White-Label Ready</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Step Visual Lifecycle */}
      <section className="section-gut py-14 lg:py-20 bg-[#fef8ec] border-b border-amber-200/80">
        <span className="inline-block rounded-full bg-amber-200/70 px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.18em] text-amber-deep">
          Lifecycle
        </span>
        <h2 className="mt-3 text-[clamp(28px,3.6vw,46px)] font-extrabold leading-[1.04]">
          From showroom counter to final EMI
        </h2>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {LIFECYCLE.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="rounded-2xl bg-white border border-amber-200 p-5 flex flex-col justify-between gap-5"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-amber-warm">
                    <Icon className="w-5 h-5" />
                  </span>
                  <span className="text-xs font-extrabold tracking-widest text-slate-400">
                    {item.step}
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-navy">{item.title}</h3>
                  <p className="mt-1 text-sm text-slate-600 leading-relaxed">{item.caption}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Supported Interactive Simulators Jump Grid */}
      <section className="section-gut py-14 lg:py-20 bg-white">
        <h2 className="text-[clamp(28px,3.6vw,46px)] font-extrabold leading-[1.04]">
          Explore every device simulator
        </h2>
        <p className="mt-2 text-slate-600 text-base sm:text-lg">
          Test how FinShield looks on the customer’s screen before you order keys.
        </p>

        <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5">
          {PLATFORMS.map((p) => {
            const Icon = p.icon;
            return (
              <Link
                key={p.name}
                to={p.to}
                className="group rounded-2xl bg-navy text-white p-5 hover:bg-navy-2 transition flex flex-col justify-between gap-4 shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-amber-warm">
                    <Icon className="w-5 h-5" />
                  </span>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-300">
                    {p.tag}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-extrabold text-base">{p.name}</span>
                  <ArrowRight className="w-4 h-4 text-amber-warm group-hover:translate-x-1 transition" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}
