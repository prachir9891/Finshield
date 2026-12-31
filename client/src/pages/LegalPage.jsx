import { Link } from "react-router-dom";
import { ArrowLeft, ShieldCheck } from "lucide-react";

const PRIVACY_SECTIONS = [
  {
    num: "01",
    title: "Information Collected",
    body: "We collect business inquiry details (name, shop or company name, phone number, and requested device category) solely to provision trial keys, demos, or white-label builds."
  },
  {
    num: "02",
    title: "Enrolled Device Telemetry",
    body: "For active business accounts, device identifiers (IMEI, serial, or VIN) and payment status flags are processed strictly on behalf of the financing merchant under written customer consent."
  },
  {
    num: "03",
    title: "Data Security & Retention",
    body: "All API traffic uses encrypted transport and role-based access controls. Once the final EMI is settled and a device is released, device lock profiles are permanently removed."
  }
];

const DISCLAIMER_SECTIONS = [
  {
    num: "01",
    title: "Customer Consent & Agreement",
    body: "Retailers, distributors, and NBFCs using FinShield must disclose the EMI lock software prior to sale and obtain explicit written consent in the financing agreement."
  },
  {
    num: "02",
    title: "Regulatory Compliance",
    body: "Device restrictions may only be applied in accordance with applicable lending regulations, notice periods, and statutory rules governing financed assets."
  },
  {
    num: "03",
    title: "Mandatory Emergency Access",
    body: "Emergency SOS calls, incoming support calls, and payment contact channels must always remain accessible even while a device is locked for overdue EMI."
  }
];

export function LegalPage({ type }) {
  const isPrivacy = type === "privacy";
  const sections = isPrivacy ? PRIVACY_SECTIONS : DISCLAIMER_SECTIONS;

  return (
    <main className="section-gut py-12 lg:py-16 bg-[#f8fafc] text-navy">
      <Link to="/" className="inline-flex items-center gap-1.5 text-sm font-bold text-royal hover:underline">
        <ArrowLeft className="w-4 h-4" />
        <span>Back to home</span>
      </Link>

      <div className="mt-5 max-w-4xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-100 px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.18em] text-royal">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Legal &amp; Compliance</span>
          </span>
          <div className="inline-flex gap-1.5 rounded-2xl bg-navy p-1.5">
            <Link
              to="/privacy-policy"
              className={`rounded-xl px-3.5 py-3 text-xs font-extrabold transition ${
                isPrivacy ? "bg-white text-navy" : "text-slate-300 hover:text-white"
              }`}
            >
              Privacy Policy
            </Link>
            <Link
              to="/disclaimer"
              className={`rounded-xl px-3.5 py-3 text-xs font-extrabold transition ${
                !isPrivacy ? "bg-white text-navy" : "text-slate-300 hover:text-white"
              }`}
            >
              Disclaimer
            </Link>
          </div>
        </div>

        <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold">
          {isPrivacy ? "Privacy Policy" : "Compliance Disclaimer"}
        </h1>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          {sections.map((sec) => (
            <div
              key={sec.title}
              className="rounded-2xl bg-white border border-slate-200 p-5 flex flex-col justify-between gap-4 shadow-sm"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-navy text-xs font-extrabold text-amber-warm">
                {sec.num}
              </span>
              <div>
                <h2 className="text-lg font-extrabold text-navy">{sec.title}</h2>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{sec.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
