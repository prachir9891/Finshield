import { useEffect, useState } from "react";
import { PhoneClock } from "../PhoneClock";
import {
  Lock,
  Unlock,
  PhoneCall,
  PhoneOff,
  ArrowDown,
  ShieldCheck,
  CreditCard,
  Camera,
  MessageSquare,
  CheckCircle2
} from "lucide-react";
import { KeyholeIcon } from "../BrandMark";

const HOME_APPS = [
  { id: "pay", label: "EMI Pay", icon: CreditCard, bg: "bg-sky-400 text-slate-950" },
  { id: "calls", label: "Calls", icon: PhoneCall, bg: "bg-amber-400 text-slate-950" },
  { id: "msg", label: "Alerts", icon: MessageSquare, bg: "bg-emerald-400 text-slate-950" },
  { id: "cam", label: "Scanner", icon: Camera, bg: "bg-white text-slate-950" }
];

export function HeroSection({ onOpenContact, emiState, onChange }) {
  const [inCall, setInCall] = useState(false);
  const [phoneToast, setPhoneToast] = useState("");
  const isLocked = emiState === "overdue";

  useEffect(() => {
    setInCall(false);
    if (isLocked) setPhoneToast("");
  }, [isLocked]);

  const triggerToast = (msg) => {
    setPhoneToast(msg);
    setTimeout(() => setPhoneToast(""), 2400);
  };

  const handleSetState = (next) => {
    onChange("android", next);
    setInCall(false);
    setPhoneToast("");
  };

  return (
    <section
      className="relative overflow-hidden section-gut py-8 sm:py-10 lg:py-14 lg:min-h-[calc(100svh-86px)] flex items-center text-navy border-b border-indigo-200/70"
      style={{
        background:
          "radial-gradient(58% 72% at 82% 45%, #c7d2fe 0%, rgba(186, 230, 253, 0.5) 45%, transparent 78%), #f4f7ff"
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.45]"
        style={{
          backgroundImage:
            "linear-gradient(#e2e8f0 1px, transparent 1px), linear-gradient(90deg, #e2e8f0 1px, transparent 1px)",
          backgroundSize: "52px 52px"
        }}
      />

      <div className="relative z-10 w-full grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_auto] lg:grid-cols-[1.15fr_0.85fr] items-center gap-8">
        {/* Left Representation + Bento Metrics */}
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white px-3.5 py-1 text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.14em] sm:tracking-[0.18em] text-royal shadow-sm mb-5">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>Android · iPhone · TV · EV · Google DLC</span>
          </div>

          <h1 className="max-w-[12em] text-[clamp(32px,4.5vw,64px)] font-extrabold leading-[1.01] text-navy">
            Sell on EMI. Lock the device if payment stops.
          </h1>

          <p className="mt-4 max-w-[34em] text-base sm:text-lg text-slate-600 leading-relaxed">
            One EMI locker suite for smartphones, smart TVs, and electric scooters. Remind on time, lock on default, unlock on payment.
          </p>

          <div className="mt-6 grid grid-cols-2 items-center gap-2 sm:flex sm:flex-wrap sm:gap-3">
            <button
              type="button"
              onClick={() => onOpenContact("Android Keys")}
              className="cta-dark inline-flex min-h-12 items-center justify-center gap-1.5 sm:gap-2.5 rounded-[10px] px-2 sm:px-5 text-sm sm:text-lg font-bold transition active:translate-y-px"
            >
              <KeyholeIcon className="w-6 h-6" />
              <span>Contact Us</span>
            </button>

            <a
              href="#android-keys"
              className="inline-flex min-h-12 items-center justify-center gap-1.5 sm:gap-2 rounded-[10px] bg-navy/90 px-2 sm:px-5 text-sm sm:text-base font-bold text-white hover:bg-navy transition shadow-md"
            >
              <span>See how it works</span>
              <ArrowDown className="w-4 h-4 text-amber-warm shrink-0" />
            </a>
          </div>

          {/* Mini visual metric bento + platform jump chips */}
          <div className="mt-7 grid grid-cols-3 gap-2.5 sm:gap-3 max-w-md">
            {[
              { val: "30s", lbl: "QR Enroll" },
              { val: "0.8s", lbl: "Lock Speed" },
              { val: "5+", lbl: "Platforms" }
            ].map((m) => (
              <div
                key={m.lbl}
                className="rounded-2xl border border-indigo-100 bg-white/90 px-2 py-2.5 sm:px-4 sm:py-3 shadow-sm"
              >
                <span className="block text-xl sm:text-2xl font-extrabold text-royal">{m.val}</span>
                <span className="block text-[11px] sm:text-xs font-bold text-slate-500">{m.lbl}</span>
              </div>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {[
              { label: "Android", href: "#android-keys" },
              { label: "iPhone", href: "#iphone-keys" },
              { label: "Smart TV", href: "#android-tv-locker" },
              { label: "EV Scooter", href: "#ev-scooter-locker" },
              { label: "Google DLC", href: "#google-dlc-keys" }
            ].map((chip) => (
              <a
                key={chip.label}
                href={chip.href}
                className="rounded-full bg-navy px-3.5 py-2.5 text-xs font-bold text-white hover:bg-navy-2 transition"
              >
                {chip.label} →
              </a>
            ))}
          </div>
        </div>

        {/* Right Interactive Phone Simulator */}
        <div className="flex flex-col items-center">
          <div className="phone-chassis relative w-[248px] sm:w-[272px] aspect-[1/2.02] rounded-[40px] p-[10px] shadow-device">
            <div className="absolute inset-[4px] rounded-[38px] bg-[#020617]" />
            <div
              className={`relative h-full w-full rounded-[32px] overflow-hidden flex flex-col justify-between p-4 transition-all duration-500 ${
                isLocked
                  ? "bg-gradient-to-b from-[#3b0d15] via-[#171123] to-[#090d16]"
                  : "bg-gradient-to-b from-[#4f46e5] via-[#312e81] to-[#0f172a]"
              }`}
            >
              <div className="flex items-center justify-between text-[11px] font-bold text-white/90 pt-1 px-1">
                <PhoneClock />
                <div className="h-4 w-16 rounded-full bg-black/75" />
                <span>5G · 94%</span>
              </div>

              {inCall ? (
                <div className="my-auto rounded-2xl border border-sky-400/35 bg-slate-950/95 p-5 text-center shadow-2xl">
                  <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-sky-400/20 text-sky-300 animate-pulse">
                    <PhoneCall className="w-7 h-7" />
                  </div>
                  <p className="text-base font-extrabold text-white">Calling Shop Desk</p>
                  <p className="mt-1 text-xs text-slate-300">+91 88826 53043 · Connected</p>
                  <button
                    type="button"
                    onClick={() => setInCall(false)}
                    className="mt-5 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-slate-900 border border-white/25 py-2.5 text-xs font-extrabold text-white hover:bg-slate-800 transition"
                  >
                    <PhoneOff className="w-4 h-4 text-amber-warm" />
                    <span>End Call</span>
                  </button>
                </div>
              ) : isLocked ? (
                <div className="my-auto rounded-2xl border border-amber/50 bg-slate-950/90 p-5 text-center shadow-2xl backdrop-blur">
                  <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber/20 text-amber-warm">
                    <Lock className="w-7 h-7" />
                  </div>
                  <p className="text-lg font-extrabold text-white">Phone locked</p>
                  <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">
                    Pay your EMI to unlock this phone.
                  </p>
                  <div className="mt-4 space-y-2">
                    <button
                      type="button"
                      onClick={() => {
                        handleSetState("paid");
                        triggerToast("Payment verified · Unlocked!");
                      }}
                      className="w-full rounded-xl bg-slate-900 border border-amber/60 py-2.5 text-xs font-extrabold text-white hover:bg-slate-800 transition"
                    >
                      Pay EMI Now
                    </button>
                    <button
                      type="button"
                      onClick={() => setInCall(true)}
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-slate-900/80 border border-white/20 py-2 text-[11px] font-bold text-slate-200 hover:bg-slate-800 transition"
                    >
                      <PhoneCall className="w-3.5 h-3.5 text-sky-300" />
                      <span>Emergency &amp; Shop Call</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="my-auto space-y-3">
                  <div className="rounded-2xl bg-white/14 p-4 backdrop-blur-md border border-white/25 text-center">
                    <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-400/20 text-emerald-300">
                      <Unlock className="w-6 h-6" />
                    </div>
                    <p className="text-base font-extrabold text-white">{emiState === "reminder" ? "EMI due tomorrow" : "EMI paid. Phone unlocked."}</p>
                    <p className="mt-1 text-xs text-indigo-100">{emiState === "reminder" ? "Tap EMI Pay to pay early." : "Next payment in 30 days"}</p>
                  </div>

                  {phoneToast && (
                    <div className="flex items-center justify-center gap-1.5 rounded-xl bg-slate-950/90 px-3 py-2 text-[11px] font-bold text-emerald-300 border border-emerald-400/35">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      <span>{phoneToast}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-4 gap-2 px-1 pt-1">
                    {HOME_APPS.map((app) => {
                      const Icon = app.icon;
                      return (
                        <button
                          key={app.id}
                          type="button"
                          onClick={() => {
                            if (app.id === "calls") setInCall(true);
                            else if (app.id === "pay") handleSetState("paid");
                            else triggerToast(`${app.label} active · EMI clear`);
                          }}
                          aria-label={app.label}
                          title={app.label}
                          className={`aspect-square rounded-xl flex items-center justify-center shadow hover:scale-[1.03] transition ${app.bg}`}
                        >
                          <Icon className="w-4 h-4" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="mx-auto h-1 w-24 rounded-full bg-white/40 mb-0.5" />
            </div>
          </div>

          {/* Interactive toggle */}
          <div className="mt-6 text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-slate-500 mb-2.5">
              Try it: toggle status or tap inside phone
            </p>
            <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-md">
              <button
                type="button"
                onClick={() => handleSetState("paid")}
                className={`rounded-lg px-4 py-3 text-sm font-extrabold transition ${
                  emiState === "paid"
                    ? "bg-navy text-white shadow"
                    : "text-slate-600 hover:text-navy"
                }`}
              >
                EMI paid
              </button>
              <button
                type="button"
                onClick={() => handleSetState("overdue")}
                className={`rounded-lg px-4 py-3 text-sm font-extrabold transition ${
                  emiState === "overdue"
                    ? "bg-navy text-amber-warm shadow"
                    : "text-slate-600 hover:text-navy"
                }`}
              >
                EMI overdue
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
