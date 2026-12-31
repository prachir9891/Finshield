import { useEffect, useRef, useState } from "react";
import { Tv, Lock, Unlock, BellRing, RotateCcw, ShieldAlert, QrCode } from "lucide-react";
import { FamilyVideo } from "../FamilyVideo";
import { KeyholeIcon } from "../BrandMark";

const CHANNELS = [
  { id: "cinema", name: "Cinema", start: 10, framing: "object-cover" },
  { id: "sports", name: "Sports Live", start: 0, framing: "object-cover scale-[1.45] origin-left" },
  { id: "series", name: "Series", start: 0, framing: "object-cover scale-125 origin-right" },
  { id: "kids", name: "Kids HD", start: 10, framing: "object-cover scale-150 origin-bottom" }
];

const TV_FLOW_STEPS = [
  {
    num: "01",
    title: "Dealer Cloud Sync",
    desc: "Bind TV serial/MAC & stream EMI status.",
    state: "unlocked"
  },
  {
    num: "02",
    title: "Corner Reminder",
    desc: "Show non-intrusive pre-due alert banner.",
    state: "reminder"
  },
  {
    num: "03",
    title: "Full Lock & UPI",
    desc: "Pause screen on overdue; unlock on UPI pay.",
    state: "locked"
  }
];

const TV_SCENES = [
  {
    title: "Family cricket night",
    caption: "The family watches the match while an EMI reminder appears.",
    image: "/images/tv-ad/scene-1-watching.jpg",
    state: "reminder"
  },
  {
    title: "EMI overdue",
    caption: "The TV pauses the show and displays the payment prompt.",
    image: "/images/tv-ad/scene-2-locked.jpg",
    state: "locked"
  },
  {
    title: "Payment confirmed",
    caption: "The TV unlocks and the family can keep watching.",
    image: "/images/tv-ad/scene-3-unlocked.jpg",
    state: "unlocked"
  }
];

export function TvSection({ onOpenContact, tvState, onChange }) {
  const setTvState = (status) => onChange("tv", status);
  const [activeChannel, setActiveChannel] = useState("cinema");

  const currentChannel = CHANNELS.find((c) => c.id === activeChannel) || CHANNELS[0];
  const screen = useRef(null);

  useEffect(() => {
    const video = screen.current;
    if (tvState === "locked" || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      video.pause();
      return;
    }
    if (typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, [tvState, activeChannel]);

  function selectChannel(channel) {
    setActiveChannel(channel.id);
    screen.current.currentTime = channel.start;
  }

  return (
    <section
      id="android-tv-locker"
      className="section-gut py-14 lg:py-20 bg-slate-100 text-navy border-y border-slate-200"
    >
      {/* Header + Remote Control Strip */}
      <div className="flex flex-wrap items-end justify-between gap-5 mb-8">
        <div>
          <span className="inline-block rounded-full bg-indigo-100 px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.18em] text-royal">
            Android TV Locker
          </span>
          <h2 className="mt-3 max-w-[13em] text-[clamp(28px,3.6vw,48px)] font-extrabold leading-[1.04]">
            Android TV locker for family movie nights
          </h2>
        </div>

        {/* Docked Dark Remote Strip */}
        <div className="grid grid-cols-3 gap-1 rounded-2xl bg-navy p-1.5 shadow-lg w-full sm:w-auto sm:flex">
          <button
            type="button"
            onClick={() => setTvState("unlocked")}
            className={`inline-flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 rounded-xl px-1 sm:px-4 py-2 min-h-11 text-xs sm:text-sm font-extrabold transition ${
              tvState === "unlocked"
                ? "bg-white text-navy shadow"
                : "text-slate-300 hover:text-white"
            }`}
          >
            <Unlock className="w-4 h-4" />
            <span>Unlock TV</span>
          </button>
          <button
            type="button"
            onClick={() => setTvState("reminder")}
            className={`inline-flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 rounded-xl px-1 sm:px-4 py-2 min-h-11 text-xs sm:text-sm font-extrabold transition ${
              tvState === "reminder"
                ? "bg-royal text-white shadow"
                : "text-slate-300 hover:text-white"
            }`}
          >
            <BellRing className="w-4 h-4" />
            <span>Send reminder</span>
          </button>
          <button
            type="button"
            onClick={() => setTvState("locked")}
            className={`inline-flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 rounded-xl px-1 sm:px-4 py-2 min-h-11 text-xs sm:text-sm font-extrabold transition ${
              tvState === "locked"
                ? "bg-amber text-slate-950 shadow"
                : "text-slate-300 hover:text-white"
            }`}
          >
            <Lock className="w-4 h-4" />
            <span>Lock TV</span>
          </button>
        </div>
      </div>

      {/* Split Layout: Left Live TV Simulator, Right AI Diagram + Interactive Flow */}
      <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-8 lg:gap-10">
        {/* Left Interactive Smart TV Frame */}
        <div>
          <div className="rounded-[20px] border-[6px] sm:border-[8px] border-navy bg-slate-950 shadow-device overflow-hidden min-h-[300px] sm:min-h-[280px] sm:aspect-[16/9.4] relative flex flex-col justify-between gap-3 p-4 sm:p-5 text-white">
            <video
              ref={screen}
              aria-hidden="true"
              className={`absolute inset-0 h-full w-full ${currentChannel.framing}`}
              src="/videos/tv-family.mp4"
              poster="/images/tv-ad/scene-3-unlocked.jpg"
              muted
              playsInline
              loop
              preload="none"
              onLoadedMetadata={() => { screen.current.currentTime = currentChannel.start; }}
              onTimeUpdate={(event) => {
                const video = event.currentTarget;
                if (video.currentTime < currentChannel.start || video.currentTime >= currentChannel.start + 5) {
                  video.currentTime = currentChannel.start;
                }
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-slate-950/85 via-transparent to-slate-950/95" />
            <div className="relative flex items-center justify-between text-xs font-bold text-white">
              <span className="inline-flex items-center gap-1.5">
                <Tv className="w-4 h-4 text-sky-400" />
                Android TV · {currentChannel.name}
              </span>
              <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] text-sky-300">
                FinShield Guard
              </span>
            </div>

            <div className="relative grid grid-cols-4 gap-1 sm:gap-1.5 mt-auto" inert={tvState === "locked"}>
              {CHANNELS.map((tile) => {
                const isSelected = tile.id === activeChannel;
                return (
                  <button
                    key={tile.id}
                    type="button"
                    onClick={() => selectChannel(tile)}
                    aria-pressed={isSelected}
                    className={`rounded-lg px-1 sm:px-2.5 py-2 min-h-11 border text-[11px] sm:text-xs font-bold transition ${
                      isSelected
                        ? "border-white bg-white text-navy"
                        : "border-white/30 bg-slate-950/70 hover:bg-slate-800"
                    }`}
                  >
                    {tile.name}
                  </button>
                );
              })}
            </div>

            <div className="relative flex items-center justify-between gap-2 text-[10px] sm:text-[11px] text-slate-200">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                Cloud Synced
              </span>
              <span>Reset &amp; Sideload Blocked</span>
            </div>

            {tvState === "reminder" && (
              <div className="absolute right-4 top-12 rounded-xl border border-amber/70 bg-slate-950/90 p-3 shadow-2xl">
                <div className="flex items-center gap-1.5 text-amber-warm text-[11px] font-extrabold uppercase tracking-wider">
                  <BellRing className="w-3.5 h-3.5" />
                  <span>EMI due in 2 days</span>
                </div>
                <button
                  type="button"
                  onClick={() => setTvState("unlocked")}
                  className="mt-2 rounded-lg bg-slate-900 border border-amber/60 px-3 py-2 text-xs font-extrabold text-white hover:bg-slate-800 transition"
                >
                  Pay now
                </button>
              </div>
            )}

            {tvState === "locked" && (
              <div className="absolute inset-0 bg-slate-950/95 backdrop-blur-md flex flex-col items-center justify-center p-5 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber/20 text-amber-warm mb-2.5">
                  <Lock className="w-6 h-6" />
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-white">TV Locked</h3>
                <p className="mt-1 text-xs sm:text-sm text-slate-300">
                  Pay the overdue EMI to resume your show.
                </p>
                <button
                  type="button"
                  onClick={() => setTvState("unlocked")}
                  className="mt-3.5 inline-flex items-center gap-2 rounded-xl bg-slate-900 border border-amber/60 px-4 py-2 text-xs sm:text-sm font-extrabold text-white hover:bg-slate-800 transition"
                >
                  <QrCode className="w-4 h-4 text-amber-warm" />
                  <span>Simulate UPI payment</span>
                </button>
              </div>
            )}
          </div>
          <div className="mx-auto h-2.5 w-24 sm:w-32 bg-slate-800 rounded-b-lg" />
          <div className="mx-auto h-1.5 w-40 sm:w-56 bg-slate-300 rounded-full" />

          {/* Compact Security Guard Chips */}
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <div className="flex items-center gap-2 rounded-xl bg-white border border-slate-200 px-2.5 sm:px-3.5 py-2.5 text-xs font-bold text-navy shadow-sm">
              <RotateCcw className="w-4 h-4 text-royal shrink-0" />
              <span>Factory reset blocked</span>
            </div>
            <div className="flex items-center gap-2 rounded-xl bg-white border border-slate-200 px-2.5 sm:px-3.5 py-2.5 text-xs font-bold text-navy shadow-sm">
              <ShieldAlert className="w-4 h-4 text-royal shrink-0" />
              <span>App removal blocked</span>
            </div>
          </div>
        </div>

        {/* Right Figma-Style AI Diagram + Interactive 3-Step Working Flow */}
        <div className="space-y-4">
          <div className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-device">
            <div className="aspect-[16/9] overflow-hidden bg-[#eef2ff]">
              <img
                src="/images/tv-locker-flow.jpg"
                alt="Android TV EMI Locker workflow diagram: Dealer Cloud Sync, Reminder and Overlay Lock, and UPI Pay Auto Restore"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3 gap-2.5">
            {TV_FLOW_STEPS.map((step) => {
              const selected = tvState === step.state;
              return (
                <button
                  key={step.num}
                  type="button"
                  onClick={() => setTvState(step.state)}
                  className={`rounded-2xl p-3.5 text-left transition-all border ${
                    selected
                      ? "bg-navy text-white border-navy shadow-lg"
                      : "bg-white text-navy border-slate-200 hover:border-navy"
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

          <div className="pt-1">
            <button
              type="button"
              onClick={() => onOpenContact("Android TV Locker")}
              className="cta-dark inline-flex h-12 items-center gap-2.5 rounded-[10px] pl-4 pr-5 py-2.5 text-base font-bold transition"
            >
              <KeyholeIcon className="w-5 h-5" />
              <span>Get Android TV locker</span>
            </button>
          </div>
        </div>
      </div>

      <FamilyVideo
        title="Family TV night"
        src="/videos/tv-family.mp4"
        scenes={TV_SCENES}
        deviceState={tvState}
        chapter={TV_SCENES.findIndex((scene) => scene.state === tvState)}
        onChapterChange={(index) => setTvState(TV_SCENES[index].state)}
      />
    </section>
  );
}
