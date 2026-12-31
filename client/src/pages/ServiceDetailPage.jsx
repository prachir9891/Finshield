import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  CheckCircle2,
  ArrowLeft,
  Smartphone,
  Tv,
  Zap,
  Layers,
  Lock,
  BellRing,
  ShieldCheck
} from "lucide-react";
import { KeyholeIcon } from "../components/BrandMark";

const SERVICE_MAP = {
  "emi-locker-app-development": {
    badge: "White-Label Suite",
    title: "Custom EMI Locker App Development",
    summary:
      "Launch your own branded EMI locker platform across Android, iPhone, Smart TV, and EV fleets with full dealer hierarchy.",
    icon: Layers,
    previewTitle: "YourBrand Locker Suite",
    customerRows: [
      { label: "Customer App", value: "Your Logo & Name" },
      { label: "Lock Screen", value: "Custom Brand Theme" },
      { label: "Payment Flow", value: "UPI Deep-Link Unlock" }
    ],
    adminRows: [
      { label: "Hierarchy", value: "Admin · Distributor · Shop" },
      { label: "Key Wallet", value: "Instant Credit Transfer" },
      { label: "Webhooks", value: "ERP & NBFC Ready" }
    ],
    bullets: [
      "Your app name, icon, brand colors, and custom domain",
      "Multi-tier admin, distributor, and retailer web portal",
      "Automated UPI payment links and instant webhook unlock"
    ]
  },
  "android-emi-locker": {
    badge: "Android APK",
    title: "Android EMI Locker App Development",
    summary:
      "Device-owner enterprise APK built for fast QR enrollment, uninstall protection, and instant lock/unlock.",
    icon: Smartphone,
    previewTitle: "Android Guard APK",
    customerRows: [
      { label: "Enrollment", value: "30s QR / Zero-Touch" },
      { label: "Tamper Shield", value: "Reset & Uninstall Blocked" },
      { label: "Reminders", value: "Full & Banner Alerts" }
    ],
    adminRows: [
      { label: "SIM Guard", value: "Instant SIM Swap Alert" },
      { label: "Location", value: "On-Demand GPS Ping" },
      { label: "Release", value: "1-Click Final Unlock" }
    ],
    bullets: [
      "Zero-Touch and QR code 30-second onboarding",
      "Factory reset & FRP enforcement until final EMI",
      "SIM change alert and live location ping"
    ]
  },
  "iphone-emi-locker": {
    badge: "Apple MDM",
    title: "iPhone EMI Locker App Development",
    summary:
      "Supervised iOS management for financed iPhones with custom lock messages and profile lock.",
    icon: Smartphone,
    previewTitle: "iOS Supervised MDM",
    customerRows: [
      { label: "Lock Screen", value: "Custom EMI Notice" },
      { label: "Protection", value: "Erase & Profile Locked" },
      { label: "Support", value: "Click-to-Call Shop" }
    ],
    adminRows: [
      { label: "Supervision", value: "ABM / DEP Enrollment" },
      { label: "Lost Mode", value: "Remote Lock + Location" },
      { label: "Release", value: "Auto Profile Removal" }
    ],
    bullets: [
      "Custom EMI notice directly on the iPhone lock screen",
      "Prevent device erase and MDM profile removal",
      "Instant lost-mode location lookup"
    ]
  },
  "android-tv-locker": {
    badge: "Smart TV OS",
    title: "Android TV Locker App Development",
    summary:
      "Overlay reminders and full-screen lock controls engineered for financed Android TVs.",
    icon: Tv,
    previewTitle: "Smart TV Overlay Engine",
    image: "/images/tv-locker-flow.jpg",
    customerRows: [
      { label: "Pre-Due", value: "Corner Reminder Banner" },
      { label: "Overdue", value: "Full-Screen Pay Overlay" },
      { label: "Security", value: "Reset & Sideload Guard" }
    ],
    adminRows: [
      { label: "Remote Sync", value: "Push Lock by MAC / Serial" },
      { label: "Schedule", value: "Auto Grace Period Rules" },
      { label: "Release", value: "Instant TV Restore" }
    ],
    bullets: [
      "Non-intrusive corner reminder banners before due date",
      "Full-screen payment lock overlay on missed EMI",
      "Blocks factory reset and unauthorized app removal"
    ]
  },
  "ev-scooter-locker": {
    badge: "EV IoT",
    title: "EV & Electric Scooter Locker App",
    summary:
      "Telematics and GPS locker that immobilizes parked scooters safely when EMIs are overdue.",
    icon: Zap,
    previewTitle: "EV Park-Safe Immobilizer",
    image: "/images/ev-locker-flow.jpg",
    customerRows: [
      { label: "Safety Rule", value: "Locks Only at 0 km/h" },
      { label: "Recovery", value: "Instant Ignition Unlock" },
      { label: "Cluster", value: "Overdue Alert Display" }
    ],
    adminRows: [
      { label: "Telemetry", value: "Battery & Live GPS" },
      { label: "Geofence", value: "Out-of-Zone Alerts" },
      { label: "Immobilizer", value: "CAN-Bus / Relay Control" }
    ],
    bullets: [
      "Only engages when speed is 0 km/h and scooter is parked",
      "Instant motor unlock after EMI payment clears",
      "Real-time battery level and GPS coordinates"
    ]
  }
};

const LAUNCH_STEPS = [
  { num: "01", title: "Brand Setup", desc: "Share your logo, domain, and EMI rules." },
  { num: "02", title: "App & Panel Build", desc: "We configure your customer app and cloud dashboard." },
  { num: "03", title: "Go Live", desc: "Start enrolling devices and issuing keys in days." }
];

export function ServiceDetailPage({ onOpenContact }) {
  const { slug } = useParams();
  const [previewMode, setPreviewMode] = useState("customer");
  const activeSlug = slug || "emi-locker-app-development";
  const data = SERVICE_MAP[activeSlug] || SERVICE_MAP["emi-locker-app-development"];
  const Icon = data.icon;
  const rows = previewMode === "customer" ? data.customerRows : data.adminRows;

  return (
    <main className="bg-[#f0f9ff] text-navy">
      {/* Top Dark Service Switcher Strip */}
      <div className="section-gut pt-8 pb-2 flex flex-wrap items-center justify-between gap-4">
        <Link to="/" className="inline-flex items-center gap-1.5 text-sm font-bold text-royal hover:underline">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to home</span>
        </Link>
        <div className="flex flex-wrap gap-1.5">
          {Object.entries(SERVICE_MAP).map(([key, item]) => (
            <Link
              key={key}
              to={`/services/${key}`}
              className={`rounded-full px-3.5 py-2.5 text-xs font-extrabold transition ${
                key === activeSlug
                  ? "bg-navy text-white shadow"
                  : "bg-white border border-sky-200 text-navy hover:border-navy"
              }`}
            >
              {item.badge}
            </Link>
          ))}
        </div>
      </div>

      {/* Main Split Showcase */}
      <section className="section-gut py-10 lg:py-14 border-b border-sky-200/80">
        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] items-center gap-10">
          <div>
            <span className="inline-block rounded-full bg-sky-100 px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.18em] text-sky-700">
              {data.badge}
            </span>
            <h1 className="mt-3 text-[clamp(30px,4vw,52px)] font-extrabold leading-[1.04]">
              {data.title}
            </h1>
            <p className="mt-3.5 text-base sm:text-lg text-slate-600 leading-relaxed">{data.summary}</p>

            <div className="mt-6 space-y-2.5">
              {data.bullets.map((b) => (
                <div
                  key={b}
                  className="flex items-center gap-3 rounded-2xl bg-white border border-sky-200 px-4 py-3 text-sm sm:text-base font-bold shadow-sm"
                >
                  <CheckCircle2 className="w-5 h-5 text-royal shrink-0" />
                  <span>{b}</span>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onOpenContact("White-Label Suite")}
              className="cta-dark mt-6 inline-flex h-12 items-center gap-2.5 rounded-[10px] pl-4 pr-5 py-2.5 text-base font-bold"
            >
              <KeyholeIcon className="w-5 h-5" />
              <span>Request Custom Build</span>
            </button>
          </div>

          {/* Interactive Architecture Mockup */}
          <div className="rounded-3xl bg-navy p-4 sm:p-6 text-white shadow-device border border-slate-700">
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-amber-warm shrink-0">
                  <Icon className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-sky-300">
                    Architecture Preview
                  </p>
                  <h2 className="text-base sm:text-lg font-extrabold">{data.previewTitle}</h2>
                </div>
              </div>
              <ShieldCheck className="w-5 h-5 text-amber-warm shrink-0" />
            </div>

            <div className="mt-4 grid grid-cols-2 gap-1.5 rounded-xl bg-slate-900 p-1 border border-white/10">
              <button
                type="button"
                onClick={() => setPreviewMode("customer")}
                className={`rounded-lg py-2 min-h-11 text-xs font-extrabold transition ${
                  previewMode === "customer"
                    ? "bg-white text-navy"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                Customer App
              </button>
              <button
                type="button"
                onClick={() => setPreviewMode("admin")}
                className={`rounded-lg py-2 min-h-11 text-xs font-extrabold transition ${
                  previewMode === "admin"
                    ? "bg-white text-navy"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                Admin Rules
              </button>
            </div>

            <div className="mt-4 space-y-2.5">
              {data.image && (
                <div className="overflow-hidden rounded-xl border border-white/15 bg-white aspect-[16/9]">
                  <img
                    src={data.image}
                    alt={data.title}
                    className="h-full w-full object-cover"
                  />
                </div>
              )}
              {rows.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-1 sm:grid-cols-[0.8fr_1.2fr] items-center gap-1 sm:gap-2 rounded-xl bg-white/[0.06] px-4 py-3"
                >
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
                    {row.label}
                  </span>
                  <span className="text-sm font-extrabold text-white sm:text-right">{row.value}</span>
                </div>
              ))}
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs font-bold">
              <button
                type="button"
                onClick={() => setPreviewMode("customer")}
                className="rounded-xl bg-slate-900 border border-white/15 px-3.5 py-2.5 text-white flex items-center justify-center gap-2 hover:bg-slate-800 transition"
              >
                <BellRing className="w-4 h-4 text-amber-warm" />
                <span>Automated Alerts</span>
              </button>
              <button
                type="button"
                onClick={() => setPreviewMode("admin")}
                className="rounded-xl bg-slate-900 border border-white/15 px-3.5 py-2.5 text-white flex items-center justify-center gap-2 hover:bg-slate-800 transition"
              >
                <Lock className="w-4 h-4 text-sky-300" />
                <span>Instant Lock / Unlock</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Launch Timeline */}
      <section className="section-gut py-12 lg:py-16 bg-white">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-navy">Launch in 3 simple steps</h2>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          {LAUNCH_STEPS.map((st) => (
            <div key={st.num} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-navy text-xs font-extrabold text-amber-warm">
                {st.num}
              </span>
              <h3 className="mt-3 text-lg font-extrabold text-navy">{st.title}</h3>
              <p className="mt-1 text-sm text-slate-600">{st.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
