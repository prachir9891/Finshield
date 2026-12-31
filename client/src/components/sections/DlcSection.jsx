import { KeyholeIcon } from "../BrandMark";

const DLC_STEPS = [
  {
    num: "01",
    title: "1. Register",
    desc: "Add the phone’s IMEI before you sell it.",
    detail: "IMEI binds directly inside Google Device Lock Controller.",
    svg: (
      <svg viewBox="0 0 80 64" className="w-16 h-12">
        <rect x="8" y="10" width="64" height="44" rx="8" fill="#4f46e5" opacity="0.14" />
        <path d="M18 22h4v20h-4zm8 0h2v20h-2zm6 0h6v20h-6zm10 0h2v20h-2zm6 0h4v20h-4zm8 0h6v20h-6z" fill="#0f172a" />
        <path d="M14 32h52" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    )
  },
  {
    num: "02",
    title: "2. Set up",
    desc: "The phone finds its EMI plan and installs the lock app.",
    detail: "Zero manual APK sideloading needed at the counter.",
    svg: (
      <svg viewBox="0 0 80 64" className="w-16 h-12">
        <rect x="24" y="6" width="32" height="52" rx="7" fill="#0f172a" />
        <rect x="28" y="12" width="24" height="40" rx="4" fill="#38bdf8" opacity="0.28" />
        <path d="M40 22v14m-5-5 5 5 5-5" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    )
  },
  {
    num: "03",
    title: "3. Lock if an EMI is missed",
    desc: "The phone is limited. Emergency calls still work.",
    detail: "Displays your payment prompt while keeping SOS open.",
    svg: (
      <svg viewBox="0 0 80 64" className="w-16 h-12">
        <path d="M40 8 62 17v15c0 13-9.5 22-22 26-12.5-4-22-13-22-26V17L40 8Z" fill="#4f46e5" />
        <rect x="31" y="29" width="18" height="14" rx="3" fill="#fbbf24" />
        <path d="M35 29v-4a5 5 0 0 1 10 0v4" fill="none" stroke="#fff" strokeWidth="2.8" />
      </svg>
    )
  },
  {
    num: "04",
    title: "4. Release",
    desc: "After the last EMI, all limits are removed.",
    detail: "One-click final release restores retail ownership.",
    svg: (
      <svg viewBox="0 0 80 64" className="w-16 h-12">
        <circle cx="40" cy="32" r="23" fill="#10b981" opacity="0.18" />
        <circle cx="40" cy="32" r="17" fill="#10b981" />
        <path d="m32 32 5.5 5.5L49 26" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }
];

export function DlcSection({ onOpenContact, activeStep, onChange }) {
  const current = DLC_STEPS.find((s) => s.num === activeStep) || DLC_STEPS[0];

  return (
    <section
      id="google-dlc-keys"
      className="section-gut py-14 lg:py-20 bg-[#ecfeff] text-navy border-b border-cyan-200/80"
    >
      <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_0.75fr] items-end gap-6">
        <div>
          <span className="inline-block rounded-full bg-sky-100 px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.18em] text-sky-700">
            Google DLC Keys
          </span>
          <h2 className="mt-3 max-w-[13em] text-[clamp(28px,3.6vw,48px)] font-extrabold leading-[1.04]">
            Google DLC keys: lock and release with Google’s own system
          </h2>
        </div>
        <p className="text-base sm:text-lg text-slate-600">
          DLC means Device Lock Controller. Select any stage below to inspect the end-to-end flow.
        </p>
      </div>

      {/* Connected Stepper Rail */}
      <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {DLC_STEPS.map((step) => {
          const selected = activeStep === step.num;
          return (
            <button
              key={step.num}
              type="button"
              onClick={() => onChange("dlc", step.num)}
              className={`rounded-2xl p-5 text-left flex flex-col justify-between transition border ${
                selected
                  ? "bg-navy text-white border-navy shadow-lg"
                  : "bg-white text-navy border-slate-200 hover:border-navy"
              }`}
            >
              <div className="flex items-start justify-between mb-4 w-full">
                <div className={selected ? "rounded-xl bg-white p-1.5" : ""}>{step.svg}</div>
                <span
                  className={`text-xs font-extrabold tracking-widest ${
                    selected ? "text-amber-warm" : "text-slate-400"
                  }`}
                >
                  {step.num}
                </span>
              </div>
              <div>
                <h3 className="text-lg font-extrabold">{step.title}</h3>
                <p className={`mt-1.5 text-sm leading-relaxed ${selected ? "text-slate-300" : "text-slate-600"}`}>
                  {step.desc}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Interactive Detail Strip + Dark CTA */}
      <div className="mt-6 rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 shadow-sm">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-royal">
            Stage {current.num} Detail
          </span>
          <p className="text-sm sm:text-base font-bold text-navy mt-0.5">{current.detail}</p>
        </div>

        <button
          type="button"
          onClick={() => onOpenContact("Google DLC Keys")}
          className="cta-dark inline-flex h-11 items-center gap-2 rounded-[10px] pl-3.5 pr-5 text-sm sm:text-base font-bold transition"
        >
          <KeyholeIcon className="w-5 h-5" />
          <span>Get Google DLC keys</span>
        </button>
      </div>
    </section>
  );
}
