import { useEffect, useState } from "react";
import { PhoneClock } from "../PhoneClock";
import {
  Lock,
  Unlock,
  Shield,
  MapPin,
  MessageSquareWarning,
  Eraser,
  PhoneCall,
  PhoneOff
} from "lucide-react";
import { KeyholeIcon } from "../BrandMark";

const STAGES = [
  {
    id: "before",
    label: "3 days before",
    title: "EMI due in 3 days",
    body: "Pay early and keep using your iPhone.",
    locked: false,
    accent: "bg-sky-400/20 text-sky-300"
  },
  {
    id: "due",
    label: "EMI day",
    title: "EMI due today",
    body: "Pay by tonight to avoid a lock.",
    locked: false,
    accent: "bg-amber/20 text-amber-warm"
  },
  {
    id: "missed",
    label: "EMI missed",
    title: "iPhone locked",
    body: "Pay your EMI to unlock. Need help? Call your shop.",
    locked: true,
    accent: "bg-amber/25 text-amber-warm"
  },
  {
    id: "paid",
    label: "EMI paid",
    title: "EMI received",
    body: "Your iPhone is unlocked. Thank you.",
    locked: false,
    accent: "bg-emerald-400/20 text-emerald-300"
  }
];

const HIGHLIGHTS = [
  { icon: MessageSquareWarning, label: "Lock with your own message", target: "missed" },
  { icon: Eraser, label: "Block erase and reset", target: "due" },
  { icon: Shield, label: "Stop profile removal", target: "before" },
  { icon: MapPin, label: "Find a locked iPhone", target: "missed" }
];

export function IPhoneSection({ onOpenContact, stageId, onChange }) {
  const [callingShop, setCallingShop] = useState(false);
  const stage = STAGES.find((s) => s.id === stageId) || STAGES[0];

  useEffect(() => setCallingShop(false), [stageId]);

  const selectStage = (id) => {
    onChange("iphone", id);
    setCallingShop(false);
  };

  return (
    <section
      id="iphone-keys"
      className="section-gut py-14 lg:py-20 text-white"
      style={{
        background: "linear-gradient(155deg, #4338ca 0%, #312e81 58%, #1e1b4b 100%)"
      }}
    >
      {/* Top Horizontal Timeline Bar */}
      <div className="flex flex-wrap items-end justify-between gap-6 mb-8">
        <div>
          <span className="inline-block rounded-full bg-white/15 px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.18em] text-sky-200">
            iPhone Keys
          </span>
          <h2 className="mt-3 max-w-[14em] text-[clamp(28px,3.6vw,48px)] font-extrabold leading-[1.04]">
            iPhone EMI locker, from first reminder to payment
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 w-full xl:w-auto">
          {STAGES.map((s, idx) => {
            const selected = s.id === stageId;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => selectStage(s.id)}
                className={`rounded-2xl px-3.5 py-2.5 text-left transition border ${
                  selected
                    ? "bg-slate-950 text-white border-amber/60 shadow-lg"
                    : "bg-slate-900/55 text-indigo-100 border-white/15 hover:bg-slate-900"
                }`}
              >
                <span className="block text-[10px] font-bold uppercase text-amber-warm">
                  Step 0{idx + 1}
                </span>
                <span className="block text-sm font-extrabold mt-0.5">{s.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Left Rules + Right iPhone */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] items-center gap-10 lg:gap-14">
        <div>
          <p className="text-base sm:text-lg text-indigo-100 max-w-xl leading-relaxed">
            Remind, lock and unlock an iPhone around each EMI date. Tap any rule card or test the buttons inside the iPhone screen.
          </p>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => selectStage(item.target)}
                  className="flex items-center gap-3 rounded-2xl bg-slate-950/75 border border-white/15 px-4 py-3.5 text-left hover:border-amber/60 hover:bg-slate-950 transition"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-sky-300 shrink-0">
                    <Icon className="w-4 h-4" />
                  </span>
                  <span className="text-sm font-bold text-white">{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-6">
            <button
              type="button"
              onClick={() => onOpenContact("iPhone Keys")}
              className="cta-dark inline-flex h-12 items-center gap-2.5 rounded-[10px] pl-4 pr-5 py-2.5 text-base font-bold transition"
            >
              <KeyholeIcon className="w-5 h-5" />
              <span>Get iPhone keys</span>
            </button>
          </div>
        </div>

        {/* Interactive iPhone Mockup */}
        <div className="flex justify-center">
          <div className="phone-chassis relative w-[248px] sm:w-[272px] aspect-[1/2.02] rounded-[42px] p-[10px] shadow-device">
            <div className="absolute inset-[4px] rounded-[42px] bg-[#020617]" />
            <div
              className={`relative h-full w-full rounded-[34px] p-4 flex flex-col justify-between overflow-hidden transition-all duration-500 ${
                stage.locked
                  ? "bg-gradient-to-b from-[#3b0d15] via-[#171123] to-[#090d16]"
                  : "bg-gradient-to-b from-[#4f46e5] via-[#312e81] to-[#0f172a]"
              }`}
            >
              <div className="mx-auto mt-1 h-5 w-24 rounded-full bg-black flex items-center justify-end px-2">
                <span className="h-2 w-2 rounded-full bg-indigo-500" />
              </div>

              <div className="text-center mt-2">
                <p className="text-xs font-bold uppercase tracking-widest text-indigo-200">{stage.label}</p>
                <p className="text-5xl font-extrabold tracking-tight text-white mt-0.5"><PhoneClock /></p>
              </div>

              {callingShop ? (
                <div className="my-auto rounded-2xl border border-sky-400/35 bg-slate-950/95 p-4 backdrop-blur-md text-center shadow-xl">
                  <PhoneCall className="w-7 h-7 text-sky-300 mx-auto animate-pulse" />
                  <p className="mt-2 text-sm font-extrabold text-white">Calling Shop...</p>
                  <p className="text-[11px] text-slate-300">+91 88826 53043</p>
                  <button
                    type="button"
                    onClick={() => setCallingShop(false)}
                    className="mt-3 w-full rounded-xl bg-slate-900 border border-white/25 py-2 text-xs font-extrabold text-white inline-flex items-center justify-center gap-1"
                  >
                    <PhoneOff className="w-3.5 h-3.5 text-amber-warm" />
                    <span>End Call</span>
                  </button>
                </div>
              ) : (
                <div className="my-auto rounded-2xl border border-white/20 bg-slate-950/75 p-4 backdrop-blur-md shadow-xl">
                  <div className="flex items-center gap-2.5 mb-2">
                    <span className={`flex h-8 w-8 items-center justify-center rounded-xl ${stage.accent}`}>
                      {stage.locked ? <Lock className="w-4 h-4" /> : <Unlock className="w-4 h-4" />}
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-200">
                      FinShield MDM
                    </span>
                  </div>
                  <p className="text-base font-extrabold text-white">{stage.title}</p>
                  <p className="mt-1 text-xs text-indigo-100 leading-relaxed">{stage.body}</p>
                  {stage.locked && (
                    <div className="mt-3 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => selectStage("paid")}
                        className="rounded-xl bg-slate-900 border border-amber/60 py-2 text-center text-[11px] font-extrabold text-white hover:bg-slate-800 transition"
                      >
                        Pay to Unlock
                      </button>
                      <button
                        type="button"
                        onClick={() => setCallingShop(true)}
                        className="rounded-xl bg-slate-900/80 border border-white/25 py-2 text-center text-[11px] font-bold text-white hover:bg-slate-800 transition"
                      >
                        Call Shop
                      </button>
                    </div>
                  )}
                </div>
              )}

              <div className="mx-auto h-1 w-24 rounded-full bg-white/45" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
