import { useState } from "react";
import {
  Cloud,
  RefreshCw,
  Lock,
  Unlock,
  Users,
  Webhook,
  BellRing,
  CheckCircle2
} from "lucide-react";
import { KeyholeIcon } from "../BrandMark";

const CLOUD_FEATURES = [
  {
    id: "batch",
    icon: Lock,
    title: "Instant Cloud Lock & Unlock",
    desc: "Control 1 or 10,000+ financed devices in 0.8s from any browser."
  },
  {
    id: "scheduler",
    icon: BellRing,
    title: "Auto EMI Scheduler",
    desc: "Send T-3 day reminders and auto-unlock the moment UPI clears."
  },
  {
    id: "hierarchy",
    icon: Users,
    title: "Dealer & Sub-Dealer Hierarchy",
    desc: "Allocate key packs to branches with role-based permissions."
  },
  {
    id: "webhooks",
    icon: Webhook,
    title: "NBFC & ERP REST Webhooks",
    desc: "Sync loan schedules and repayment events automatically."
  }
];

const FLEET = [
  { id: "android", name: "Galaxy A15 · Android", lock: "overdue", unlock: "paid" },
  { id: "iphone", name: "iPhone 15 · MDM", lock: "missed", unlock: "paid" },
  { id: "tv", name: "Android TV", lock: "locked", unlock: "unlocked" },
  { id: "ev", name: "Urban EV Scooter", lock: "locked", unlock: "ready" },
  { id: "dlc", name: "Android · Google DLC", lock: "03", unlock: "04" }
];

const STATUS = {
  paid: "EMI paid",
  reminder: "Reminder sent",
  overdue: "Overdue",
  before: "Due in 3 days",
  due: "Due today",
  missed: "EMI missed",
  unlocked: "TV unlocked",
  locked: "EMI overdue",
  parked: "Parked",
  riding: "On the road",
  pending: "Lock after parking",
  ready: "Ready to ride",
  "01": "Registered",
  "02": "Enrolled",
  "03": "EMI missed",
  "04": "Released"
};

export function CloudSection({ onOpenContact, devices, onChange }) {
  const [activeFeature, setActiveFeature] = useState("batch");
  const [lastEvent, setLastEvent] = useState("All five previews are connected.");

  function toggleDeviceLock(device) {
    const status = devices[device.id];
    let next = status === device.lock ? device.unlock : device.lock;
    if (status === "riding") next = "pending";
    if (status === "pending") next = "riding";
    onChange(device.id, next);
    setLastEvent(device.name + " · " + STATUS[next]);
  }

  return (
    <section
      id="cloud-platform"
      className="section-gut py-14 lg:py-20 bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-[#0f172a] text-white border-b border-indigo-950"
    >
      <div className="flex flex-wrap items-end justify-between gap-5 mb-8">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.18em] text-sky-300">
            <Cloud className="w-3.5 h-3.5" />
            <span>Cloud Control Panel</span>
          </span>
          <h2 className="mt-3 max-w-[15em] text-[clamp(28px,3.6vw,48px)] font-extrabold leading-[1.04]">
            One cloud console to track, lock &amp; unlock every asset
          </h2>
        </div>
        <p className="max-w-md text-sm sm:text-base text-indigo-200">
          Manage smartphones, TVs, and EV scooters in real time. Click Lock or Unlock in the live cloud preview below.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] items-center gap-8 lg:gap-10">
        {/* Left Interactive Cloud Capabilities */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {CLOUD_FEATURES.map((feat) => {
            const Icon = feat.icon;
            const selected = activeFeature === feat.id;
            return (
              <button
                key={feat.id}
                type="button"
                onClick={() => setActiveFeature(feat.id)}
                className={`rounded-2xl p-4 text-left transition border flex flex-col justify-between gap-3 ${
                  selected
                    ? "bg-white text-navy border-white shadow-device"
                    : "bg-white/[0.06] text-white border-white/15 hover:bg-white/10"
                }`}
              >
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                    selected ? "bg-navy text-amber-warm" : "bg-white/10 text-sky-300"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </span>
                <div>
                  <h3 className="text-sm sm:text-base font-extrabold">{feat.title}</h3>
                  <p
                    className={`mt-1 text-xs leading-relaxed ${
                      selected ? "text-slate-600" : "text-indigo-200"
                    }`}
                  >
                    {feat.desc}
                  </p>
                </div>
              </button>
            );
          })}

          <div className="sm:col-span-2 pt-2">
            <button
              type="button"
              onClick={() => onOpenContact("White-Label Suite")}
              className="inline-flex h-12 items-center gap-2.5 rounded-[10px] bg-white px-5 text-sm sm:text-base font-extrabold text-navy hover:bg-amber-warm transition shadow-lg"
            >
              <KeyholeIcon className="w-5 h-5" />
              <span>Get Cloud Panel Access</span>
            </button>
          </div>
        </div>

        {/* Right Live Interactive Cloud Console Card */}
        <div className="rounded-2xl sm:rounded-3xl border border-white/15 bg-slate-950/90 p-3.5 sm:p-6 shadow-device">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
            <div className="flex items-center gap-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-extrabold uppercase tracking-wider text-sky-300">
                FinShield Cloud · Live demo
              </span>
            </div>
            <button
              type="button"
              onClick={() => setLastEvent("Synced at " + new Date().toLocaleTimeString())}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 border border-white/15 px-3 py-1.5 text-xs font-bold text-white hover:bg-white/20 transition"
            >
              <RefreshCw className="w-3.5 h-3.5 text-amber-warm" />
              <span>Sync Cloud</span>
            </button>
          </div>

          <div className="mt-4 space-y-2.5">
            {FLEET.map((dev) => {
              const status = devices[dev.id];
              const locked = status === dev.lock;
              const pending = status === "pending";
              return (
              <div
                key={dev.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-3 sm:px-3.5 py-3"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-extrabold text-sky-300">{dev.id.toUpperCase()}</span>
                    <span className="text-xs sm:text-sm font-bold text-white">
                      {dev.name}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-0.5">{STATUS[status]}</p>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${
                      locked
                        ? "bg-amber/20 text-amber-warm border border-amber/40"
                        : "bg-emerald-400/15 text-emerald-300 border border-emerald-400/30"
                    }`}
                  >
                    {locked ? "Locked" : pending ? "Pending" : "Active"}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleDeviceLock(dev)}
                    className="inline-flex items-center gap-1 rounded-lg bg-navy-2 border border-white/15 px-3 py-2.5 text-xs font-extrabold text-white hover:bg-royal transition"
                  >
                    {locked || pending ? (
                      <>
                        <Unlock className="w-3.5 h-3.5 text-emerald-300" />
                        <span>{pending ? "Cancel lock" : "Unlock"}</span>
                      </>
                    ) : (
                      <>
                        <Lock className="w-3.5 h-3.5 text-amber-warm" />
                        <span>Lock</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
              );
            })}
          </div>

          <div role="status" className="mt-4 flex items-center gap-2 rounded-xl bg-white/[0.05] border border-white/10 px-3.5 py-2.5 text-xs text-emerald-300 font-semibold">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span className="min-w-0">{lastEvent}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
