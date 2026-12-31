import { Link, useLocation, useNavigate } from "react-router-dom";
import { MapPin, Phone, MessageCircle, ArrowUpRight, ChevronRight, ShieldCheck } from "lucide-react";
import { BrandLogo, HeaderSweep, KeyholeIcon } from "./BrandMark";

const PRODUCT_LINKS = [
  { id: "android-keys", label: "Android Keys" },
  { id: "iphone-keys", label: "iPhone Keys" },
  { id: "android-tv-locker", label: "Android TV Locker" },
  { id: "ev-scooter-locker", label: "EV & Electric Scooter Locker" },
  { id: "google-dlc-keys", label: "Google DLC Keys" }
];

const SERVICE_LINKS = [
  { to: "/services/emi-locker-app-development", label: "EMI Locker App Development" },
  { to: "/services/android-emi-locker", label: "Android EMI App Development" },
  { to: "/services/iphone-emi-locker", label: "iPhone EMI App Development" },
  { to: "/services/android-tv-locker", label: "TV EMI App Development" },
  { to: "/services/ev-scooter-locker", label: "EV EMI App Development" }
];

export function Footer({ onOpenContact }) {
  const location = useLocation();
  const navigate = useNavigate();

  const jumpTo = (id) => {
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => document.getElementById(id)?.scrollIntoView(), 120);
    } else {
      document.getElementById(id)?.scrollIntoView();
    }
  };

  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-[#312e81] via-[#1e1b4b] to-[#090d16] text-white">
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-sky-400/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-amber-400/10 blur-3xl"
      />

      <div className="relative flex flex-col lg:flex-row items-stretch">
        {/* Left signature white angled logo panel */}
        <div className="relative bg-white px-[clamp(16px,4vw,64px)] py-8 lg:py-9 lg:w-fit lg:shrink-0 flex items-center justify-start">
          <Link to="/" className="block group">
            <BrandLogo darkText size="lg" />
            <p className="mt-3 max-w-[260px] text-sm font-medium text-slate-600 leading-relaxed">
              EMI device lock platform for mobile retailers, distributors, NBFCs &amp; EV fleets.
            </p>
            <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-indigo-100 bg-indigo-50/90 px-3 py-1 text-[11px] font-extrabold text-royal">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Android · iOS · TV · EV · DLC</span>
            </span>
          </Link>
          <HeaderSweep className="hidden lg:block pointer-events-none absolute top-0 left-[calc(100%-1px)] h-full w-20 -scale-y-100" />
        </div>

        {/* Right body */}
        <div className="flex-1 section-gut lg:pl-28 py-8 lg:py-9">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/15">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-amber-warm">
                Live Product Demo
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                See it lock a phone, live.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onOpenContact("Live Demo")}
              className="cta-dark inline-flex h-12 items-center gap-2.5 rounded-[10px] pl-4 pr-5 py-2.5 text-base font-bold transition"
            >
              <KeyholeIcon className="w-5 h-5" />
              <span>Contact Us</span>
            </button>
          </div>

          <div className="grid grid-cols-1 min-[400px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-6 py-6 text-[15px]">
            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-[0.18em] text-sky-300 mb-3.5">
                Products
              </h3>
              <ul className="space-y-2 text-indigo-100/90">
                {PRODUCT_LINKS.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => jumpTo(item.id)}
                      className="group inline-flex items-center gap-1.5 text-left py-1 hover:text-white transition"
                    >
                      <ChevronRight className="w-3.5 h-3.5 shrink-0 text-sky-300/60 group-hover:translate-x-0.5 group-hover:text-amber-warm transition" />
                      <span>{item.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-[0.18em] text-amber-warm mb-3.5">
                Service
              </h3>
              <ul className="space-y-2 text-indigo-100/90">
                {SERVICE_LINKS.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="group inline-flex items-center gap-1.5 py-1 hover:text-white transition"
                    >
                      <ChevronRight className="w-3.5 h-3.5 shrink-0 text-amber-warm/60 group-hover:translate-x-0.5 group-hover:text-amber-warm transition" />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="min-[400px]:col-span-2 sm:col-span-1 lg:col-span-2 xl:col-span-1">
              <h3 className="text-xs font-extrabold uppercase tracking-[0.18em] text-white mb-3.5">
                Contact
              </h3>
              <ul className="space-y-2.5 text-indigo-100/90">
                <li>
                  <a
                    href="tel:+918882653043"
                    className="group inline-flex items-center gap-2.5 hover:text-white font-semibold transition"
                  >
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/10 text-amber-warm group-hover:bg-amber-warm group-hover:text-navy transition">
                      <Phone className="w-3.5 h-3.5" />
                    </span>
                    <span>+91 88826 53043</span>
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenContact("General Inquiry")}
                    className="group inline-flex items-center gap-2.5 hover:text-white transition"
                  >
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/10 text-sky-300 group-hover:bg-sky-300 group-hover:text-navy transition">
                      <MessageCircle className="w-3.5 h-3.5" />
                    </span>
                    <span>Request Key Demo</span>
                  </button>
                </li>
                <li className="inline-flex items-center gap-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/10 text-indigo-300">
                    <MapPin className="w-3.5 h-3.5" />
                  </span>
                  <span>Noida, India</span>
                </li>
                <li className="pt-0.5">
                  <Link
                    to="/contact"
                    className="group inline-flex items-center gap-1 text-sky-300 font-bold hover:text-amber-warm transition"
                  >
                    <span>Contact &amp; Onboarding Desk</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/10 text-sm text-indigo-200/90">
            <p>© {new Date().getFullYear()} FinShield Key Locker. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <Link to="/about" className="hover:text-white transition">
                About
              </Link>
              <Link to="/blog" className="hover:text-white transition">
                Blog
              </Link>
              <Link to="/disclaimer" className="hover:text-white transition">
                Disclaimer
              </Link>
              <Link to="/privacy-policy" className="hover:text-white transition">
                Privacy policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
