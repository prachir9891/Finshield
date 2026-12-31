import { useEffect, useState } from "react";
import { PhoneClock } from "../PhoneClock";
import {
  BellRing,
  Lock,
  ShieldAlert,
  RotateCcw,
  CreditCard,
  MapPin,
  CheckCircle2,
  PhoneCall
} from "lucide-react";
import { KeyholeIcon } from "../BrandMark";

const ANDROID_ACTIONS = [
  {
    id: "reminder",
    label: "Send EMI reminder",
    icon: BellRing,
    title: "EMI due tomorrow",
    body: "Please pay on time to keep using your phone.",
    cta: "Pay now",
    tone: "bg-royal text-white"
  },
  {
    id: "lock",
    label: "Lock or unlock phone",
    icon: Lock,
    title: "Phone locked",
    body: "Pay your EMI to unlock this phone.",
    cta: "Call your shop",
    toast: "Connecting to shop support...",
    tone: "bg-slate-950 text-white border border-amber/60"
  },
  {
    id: "uninstall",
    label: "Stop app removal",
    icon: ShieldAlert,
    title: "App can’t be removed",
    body: "Your shop manages this app until all EMIs are paid.",
    cta: "OK",
    toast: "Protection policy confirmed",
    tone: "bg-white text-navy"
  },
  {
    id: "reset",
    label: "Block factory reset",
    icon: RotateCcw,
    title: "Factory reset is blocked",
    body: "Pay all EMIs to reset this phone.",
    cta: "OK",
    toast: "FRP & reset guard active",
    tone: "bg-white text-navy"
  },
  {
    id: "sim",
    label: "Get SIM change alert",
    icon: CreditCard,
    title: "New SIM found",
    body: "Your shop has been told about this change.",
    cta: "OK",
    toast: "SIM alert acknowledged by dealer",
    tone: "bg-indigo-950 text-white"
  },
  {
    id: "location",
    label: "Find phone location",
    icon: MapPin,
    title: "Location is on",
    body: "Your shop can see where this phone is.",
    cta: "Refresh GPS · Sector 62",
    toast: "GPS ping updated · 28.627° N",
    tone: "bg-slate-900 text-white"
  }
];

export function AndroidSection({ onOpenContact, emiState, onChange }) {
  const [feature, setFeature] = useState(null);
  const activeId = feature || (emiState === "overdue" ? "lock" : emiState);
  const [screenNote, setScreenNote] = useState("");
  const active = ANDROID_ACTIONS.find((a) => a.id === activeId) || {
    icon: CheckCircle2,
    title: "Phone unlocked",
    body: "Your EMI payment is confirmed.",
    tone: "bg-white text-navy",
    cta: "Send EMI reminder"
  };
  const ActiveIcon = active.icon;

  useEffect(() => {
    setFeature(null);
    setScreenNote("");
  }, [emiState]);

  const selectAction = (id) => {
    setFeature(null);
    if (id === "lock") {
      onChange("android", emiState === "overdue" ? "paid" : "overdue");
    } else if (id === "reminder") {
      onChange("android", "reminder");
    } else {
      setFeature(id);
    }
    setScreenNote("");
  };

  return (
    <section
      id="android-keys"
      className="section-gut py-14 lg:py-20 bg-[#fef8ec] text-navy border-b border-amber-200/80"
    >
      {/* Top Centered Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
        <div>
          <span className="inline-block rounded-full bg-amber-200/70 px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.18em] text-amber-deep">
            Android Keys
          </span>
          <h2 className="mt-3 max-w-[14em] text-[clamp(28px,3.6vw,48px)] font-extrabold leading-[1.04]">
            Android EMI locker for phones you sell on EMI
          </h2>
        </div>
        <p className="max-w-md text-base sm:text-lg text-slate-600">
          Manage every phone from one panel until the final EMI is paid. Select an action to preview the customer’s screen.
        </p>
      </div>

      {/* Swapped Dock Layout: Phone on Left, 3x2 Interactive Action Matrix on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] items-center gap-10 lg:gap-14">
        {/* Left Interactive Android Device */}
        <div className="flex justify-center">
          <div className="phone-chassis relative w-[248px] sm:w-[272px] aspect-[1/2.02] rounded-[40px] p-[10px] shadow-device">
            <div className="absolute inset-[4px] rounded-[38px] bg-[#020617]" />
            <div className="relative h-full w-full rounded-[32px] bg-gradient-to-b from-[#4f46e5] via-[#312e81] to-[#0f172a] p-4 flex flex-col justify-between overflow-hidden text-white">
              <div className="flex items-center justify-between text-[11px] font-bold px-1">
                <PhoneClock />
                <div className="h-3 w-3 rounded-full bg-black/80 ring-2 ring-white/20" />
                <span>4G · 88%</span>
              </div>

              <div className="my-auto space-y-3">
                {activeId === "location" && (
                  <div className="relative h-32 rounded-2xl bg-slate-900 border border-sky-400/35 overflow-hidden flex items-center justify-center">
                    <div
                      className="absolute inset-0 opacity-25"
                      style={{
                        backgroundImage:
                          "linear-gradient(#38bdf8 1px, transparent 1px), linear-gradient(90deg, #38bdf8 1px, transparent 1px)",
                        backgroundSize: "20px 20px"
                      }}
                    />
                    <div className="relative flex items-center justify-center">
                      <span className="pulse-ring absolute h-11 w-11 rounded-full bg-sky-400/35" />
                      <MapPin className="relative w-8 h-8 text-amber-warm drop-shadow" />
                    </div>
                  </div>
                )}

                <div className={`rounded-2xl p-5 shadow-2xl transition-all duration-300 ${active.tone}`}>
                  <div className="flex items-center gap-2.5 mb-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber/20 text-amber-warm">
                      <ActiveIcon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider opacity-75">
                      FinShield Guard
                    </span>
                  </div>
                  <h3 className="text-lg font-extrabold leading-snug">{active.title}</h3>
                  <p className="mt-1.5 text-xs opacity-85 leading-relaxed">{active.body}</p>
                  <button
                    type="button"
                    onClick={() => {
                      if (activeId === "reminder") onChange("android", "paid");
                      else if (activeId === "paid") selectAction("reminder");
                      else setScreenNote(active.toast);
                    }}
                    className="mt-4 w-full rounded-xl bg-slate-950 border border-white/20 px-3 py-2 text-center text-xs font-extrabold text-white hover:bg-slate-800 transition inline-flex items-center justify-center gap-1.5"
                  >
                    {activeId === "lock" && <PhoneCall className="w-3.5 h-3.5 text-amber-warm" />}
                    <span>{active.cta}</span>
                  </button>
                  {activeId === "lock" && (
                    <button type="button" onClick={() => onChange("android", "paid")}
                      className="mt-2 w-full rounded-xl bg-amber py-2 text-xs font-bold text-navy">
                      Pay &amp; unlock
                    </button>
                  )}
                </div>

                <div className="flex items-center justify-center gap-1.5 text-[11px] text-sky-300 font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{screenNote || "Synced with Cloud Console"}</span>
                </div>
              </div>

              <div className="mx-auto h-1 w-24 rounded-full bg-white/40" />
            </div>
          </div>
        </div>

        {/* Right Interactive Control Matrix */}
        <div>
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5">
            {ANDROID_ACTIONS.map((item, idx) => {
              const Icon = item.icon;
              const selected = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectAction(item.id)}
                  className={`rounded-2xl p-3 sm:p-4 text-left transition border flex flex-col justify-between gap-2.5 ${
                    selected
                      ? "bg-navy text-white border-navy shadow-lg"
                      : "bg-white text-navy border-amber-200 hover:border-navy"
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                        selected ? "bg-white/15 text-amber-warm" : "bg-navy text-white"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </span>
                    <span
                      className={`text-xs font-extrabold ${
                        selected ? "text-amber-warm" : "text-slate-400"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                  </div>
                  <span className="text-sm sm:text-base font-extrabold">{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-6">
            <button
              type="button"
              onClick={() => onOpenContact("Android Keys")}
              className="cta-dark inline-flex h-12 items-center gap-2.5 rounded-[10px] pl-4 pr-5 py-2.5 text-base font-bold transition"
            >
              <KeyholeIcon className="w-5 h-5" />
              <span>Get Android keys</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
