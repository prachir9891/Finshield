import { useEffect, useRef, useState } from "react";
import {
  Power,
  Lock,
  Unlock,
  MapPin,
  BatteryCharging,
  Volume2
} from "lucide-react";
import { FamilyVideo } from "../FamilyVideo";
import { KeyholeIcon } from "../BrandMark";

const EV_FLOW_STEPS = [
  {
    num: "01",
    title: "Cloud EMI Check",
    desc: "Panel tracks due dates & sends alerts.",
    action: "remind"
  },
  {
    num: "02",
    title: "Park-Lock at 0 km/h",
    desc: "IoT relay blocks next start only when parked.",
    action: "lock"
  },
  {
    num: "03",
    title: "Pay & Unlock",
    desc: "Payment unlocks the ignition for the next ride.",
    action: "unlock"
  }
];

const RIDE_SCENES = [
  {
    title: "A family scooter ride",
    caption: "With the EMI up to date, the family sets off.",
    image: "/images/ev-ad/scene-1-riding.jpg",
    state: "riding"
  },
  {
    title: "Parked with an overdue EMI",
    caption: "At 0 km/h, the ignition locks until the EMI is paid.",
    image: "/images/ev-ad/scene-2-stopped.jpg",
    state: "locked"
  },
  {
    title: "Ready to ride again",
    caption: "Payment clears the lock. The rider can start the scooter.",
    image: "/images/ev-ad/scene-3-resumed.jpg",
    state: "ready"
  }
];

export function EvSection({ onOpenContact, rideState, onChange }) {
  const [driveMode, setDriveMode] = useState("sport");
  const [pingNote, setPingNote] = useState("");
  const pingTimer = useRef(null);
  useEffect(() => () => clearTimeout(pingTimer.current), []);

  const pending = rideState === "pending";
  const isLocked = rideState === "locked";
  const isOverdue = pending || isLocked;
  const isRunning = rideState === "riding" || pending;
  const targetSpeed = isRunning ? (driveMode === "sport" ? 45 : 28) : 0;
  const [speed, setSpeed] = useState(0);
  useEffect(() => {
    if (!targetSpeed || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setSpeed(targetSpeed);
      return;
    }
    const start = performance.now();
    let frame;
    function accelerate(time) {
      const progress = Math.min(1, (time - start) / 1100);
      setSpeed(Math.round(targetSpeed * (1 - (1 - progress) ** 2)));
      if (progress < 1) frame = requestAnimationFrame(accelerate);
    }
    frame = requestAnimationFrame(accelerate);
    return () => cancelAnimationFrame(frame);
  }, [targetSpeed]);
  const activeFlow = isOverdue ? "02" : rideState === "ready" ? "03" : "01";

  function handleToggleEmi(next) {
    if (next === "overdue") {
      onChange("ev", isRunning ? "pending" : "locked");
    } else {
      onChange("ev", isRunning ? "riding" : "ready");
    }
  }

  function toggleIgnition() {
    if (isRunning) onChange("ev", pending ? "locked" : "parked");
    else if (!isLocked) onChange("ev", "riding");
  }

  const triggerPing = () => {
    setPingNote("Horn & GPS Ping Sent · Sector 62");
    clearTimeout(pingTimer.current);
    pingTimer.current = setTimeout(() => setPingNote(""), 2400);
  };

  return (
    <section
      id="ev-scooter-locker"
      className="section-gut py-14 lg:py-20 text-navy overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #fde68a 0%, #fbbf24 65%, #f59e0b 100%)"
      }}
    >
      {/* Top Header + Inline Dark Controls */}
      <div className="flex flex-wrap items-end justify-between gap-5 mb-10">
        <div>
          <span className="inline-block rounded-full bg-navy/10 px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.18em] text-navy">
            EV &amp; Electric Scooter Locker
          </span>
          <h2 className="mt-3 max-w-[14em] text-[clamp(28px,3.6vw,48px)] font-extrabold leading-[1.04] text-navy">
            EV scooter locker: pay the EMI, start the ride
          </h2>
        </div>

        <div className="grid grid-cols-1 min-[420px]:flex items-stretch gap-2.5 w-full min-[420px]:w-auto">
          <div className="rounded-2xl bg-navy p-1.5 grid grid-cols-2 min-[420px]:inline-flex shadow-lg">
            <button
              type="button"
              onClick={() => handleToggleEmi("paid")}
              className={`rounded-xl px-3.5 py-2 min-h-11 text-sm font-extrabold transition ${
                !isOverdue ? "bg-white text-navy" : "text-slate-300 hover:text-white"
              }`}
            >
              EMI paid
            </button>
            <button
              type="button"
              onClick={() => handleToggleEmi("overdue")}
              className={`rounded-xl px-3.5 py-2 min-h-11 text-sm font-extrabold transition ${
                isOverdue ? "bg-amber text-slate-950" : "text-slate-300 hover:text-white"
              }`}
            >
              EMI overdue
            </button>
          </div>

          <button
            type="button"
            onClick={toggleIgnition}
            disabled={isLocked}
            className={`cta-dark inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-2.5 min-h-11 text-sm font-extrabold transition ${
              isLocked ? "opacity-60 cursor-not-allowed" : ""
            }`}
          >
            <Power className="w-4 h-4 text-amber-warm" />
            <span>{isRunning ? "Stop scooter" : "Start scooter"}</span>
          </button>
        </div>
      </div>

      {/* Left Cluster + Right 2x2 Visual Tiles */}
      <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] items-center gap-10">
        {/* Interactive EV Speedometer Cluster */}
        <div className="flex justify-center">
          <div className="w-full max-w-[390px] rounded-[28px] sm:rounded-[34px] border-[6px] sm:border-[8px] border-navy bg-navy p-3.5 sm:p-6 text-white shadow-device">
            <div className="flex items-center justify-between gap-1.5 text-[11px] sm:text-xs font-bold text-slate-300">
              <span className="inline-flex items-center gap-1.5 text-emerald-400">
                <BatteryCharging className="w-4 h-4" />
                86% · 94 km range
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setDriveMode(driveMode === "sport" ? "eco" : "sport")}
                  className="rounded-full bg-slate-800 border border-white/15 px-2.5 py-2 text-[10px] font-extrabold uppercase tracking-wider text-white hover:bg-slate-700"
                >
                  Mode: {driveMode}
                </button>
                <button
                  type="button"
                  onClick={triggerPing}
                  aria-label="Locate scooter"
                  className="rounded-full bg-slate-800 border border-white/15 p-1.5 text-sky-300 hover:bg-slate-700"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="relative mx-auto my-5 flex h-44 w-44 sm:h-52 sm:w-52 items-center justify-center">
              <svg viewBox="0 0 220 220" className="h-full w-full -rotate-90">
                <circle
                  cx="110"
                  cy="110"
                  r="90"
                  fill="none"
                  stroke="#1e293b"
                  strokeWidth="16"
                />
                <circle
                  cx="110"
                  cy="110"
                  r="90"
                  fill="none"
                  stroke={isOverdue ? "#f59e0b" : isRunning ? "#34d399" : "#38bdf8"}
                  strokeWidth="16"
                  strokeLinecap="round"
                  strokeDasharray="565"
                  strokeDashoffset={565 * (1 - speed / 65)}
                />
              </svg>

              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-5xl sm:text-6xl font-extrabold tracking-tight tabular-nums">{isRunning ? speed : 0}</span>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400 mt-1">
                  km/h
                </span>
              </div>
            </div>

            <div
              className={`rounded-2xl px-3 sm:px-4 py-3.5 flex flex-wrap items-center justify-between gap-2 transition-colors ${
                isOverdue
                  ? "bg-amber/20 border border-amber/40"
                  : isRunning
                  ? "bg-emerald-500/20 border border-emerald-400/40"
                  : "bg-white/10 border border-white/15"
              }`}
            >
              <div className="flex items-center gap-2.5">
                {isOverdue ? (
                  <Lock className="w-5 h-5 text-amber-warm shrink-0" />
                ) : (
                  <Unlock className="w-5 h-5 text-emerald-300 shrink-0" />
                )}
                <div>
                  <p className="text-sm font-extrabold">
                    {pingNote
                      ? pingNote
                      : isOverdue
                      ? pending ? "Lock pending" : "Park-Lock Active"
                      : isRunning
                      ? "Motor Running"
                      : "Ready to ride"}
                  </p>
                  <p className="text-xs text-slate-300">
                    {isOverdue
                      ? pending ? "Ignition locks after parking." : "EMI overdue. Pay to unlock ignition."
                      : isRunning
                      ? `EMI verified · ${driveMode.toUpperCase()} mode`
                      : "Press start."}
                  </p>
                </div>
              </div>
              {isOverdue ? (
                <button
                  type="button"
                  onClick={() => handleToggleEmi("paid")}
                  className="rounded-lg bg-slate-950 border border-amber/60 px-3 py-2.5 text-xs font-extrabold text-white shrink-0"
                >
                  {pending ? "Pay EMI" : "Pay & Unlock"}
                </button>
              ) : (
                <span className="h-3 w-3 rounded-full bg-emerald-400 shrink-0" />
              )}
            </div>
          </div>
        </div>

        {/* Right Visual Diagram + Interactive Working Flow */}
        <div className="space-y-4">
          <div className="group overflow-hidden rounded-2xl border border-navy/15 bg-white shadow-device">
            <div className="aspect-[16/9] overflow-hidden bg-[#fef8ec]">
              <img
                src="/images/ev-locker-flow.jpg"
                alt="EV Electric Scooter EMI Locker working flow: Cloud EMI Check, Smart IoT Relay, and Instant Ignition Unlock"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </div>
          </div>

          {/* Interactive 3-Step Working Flow */}
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3 gap-2.5">
            {EV_FLOW_STEPS.map((step) => {
              const selected = activeFlow === step.num;
              return (
                <button
                  key={step.num}
                  type="button"
                  onClick={() => handleToggleEmi(step.action === "lock" ? "overdue" : "paid")}
                  className={`rounded-2xl p-3.5 text-left transition-all border ${
                    selected
                      ? "bg-navy text-white border-navy shadow-lg"
                      : "bg-white/90 text-navy border-navy/15 hover:bg-white hover:border-navy"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[11px] font-extrabold tracking-widest ${
                        selected ? "text-amber-warm" : "text-royal"
                      }`}
                    >
                      STEP {step.num}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full ${
                        selected ? "bg-amber-warm animate-pulse" : "bg-slate-300"
                      }`}
                    />
                  </div>
                  <p className="mt-1 text-sm font-extrabold leading-snug">{step.title}</p>
                  <p
                    className={`mt-0.5 text-xs leading-relaxed ${
                      selected ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    {step.desc}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="pt-1 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenContact("EV Scooter Locker")}
              className="cta-dark inline-flex h-12 items-center gap-2.5 rounded-[10px] pl-4 pr-5 py-2.5 text-base font-bold transition"
            >
              <KeyholeIcon className="w-5 h-5" />
              <span>Get EV scooter locker</span>
            </button>
            <button
              type="button"
              onClick={triggerPing}
              className="inline-flex h-12 items-center gap-2 rounded-[10px] bg-white/90 border border-navy/20 px-4 text-sm font-extrabold text-navy hover:bg-white transition shadow-sm"
            >
              <MapPin className="w-4 h-4 text-royal" />
              <span>Locate scooter</span>
            </button>
          </div>
        </div>
      </div>

      <FamilyVideo
        title="A family ride on an electric scooter"
        src="/videos/ev-family.mp4"
        scenes={RIDE_SCENES}
        deviceState={rideState}
        chapter={isLocked ? 1 : rideState === "ready" ? 2 : 0}
        onChapterChange={(index) => onChange("ev", RIDE_SCENES[index].state)}
      />
    </section>
  );
}
