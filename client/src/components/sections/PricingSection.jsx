import { useState } from "react";
import { Check } from "lucide-react";
import { KeyholeIcon } from "../BrandMark";

const PACK_TIERS = [
  { id: "50", label: "50 Keys", multiplier: 1, suffix: "starter pack" },
  { id: "250", label: "250 Keys", multiplier: 0.88, suffix: "distributor pack (-12%)" },
  { id: "1000", label: "1,000+ Keys", multiplier: 0.75, suffix: "enterprise pack (-25%)" }
];

function formatPrice(baseLabel, multiplier) {
  const num = Number(String(baseLabel).replace(/[^0-9]/g, ""));
  if (!num) return baseLabel;
  return `₹${Math.round(num * multiplier)}`;
}

export function PricingSection({ plans, onOpenContact }) {
  const [packId, setPackId] = useState("50");
  const pack = PACK_TIERS.find((p) => p.id === packId) || PACK_TIERS[0];

  return (
    <section
      id="pricing"
      className="section-gut py-14 lg:py-20 bg-[#eef2ff] text-navy border-b border-indigo-200"
    >
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <span className="inline-block rounded-full bg-indigo-100 px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.18em] text-royal">
            Key Packs &amp; White-Label
          </span>
          <h2 className="mt-3 text-[clamp(28px,3.6vw,48px)] font-extrabold leading-[1.04]">
            Simple key packs for every shop and NBFC
          </h2>
        </div>

        {/* Clickable Dark Pack Volume Switcher */}
        <div className="rounded-2xl bg-navy p-1.5 grid grid-cols-3 w-full sm:w-auto sm:inline-flex gap-1 shadow-md">
          {PACK_TIERS.map((tier) => (
            <button
              key={tier.id}
              type="button"
              onClick={() => setPackId(tier.id)}
              className={`rounded-xl px-1 sm:px-4 py-2 min-h-11 text-xs sm:text-sm font-extrabold transition ${
                packId === tier.id
                  ? "bg-white text-navy shadow"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              {tier.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
        {plans.map((plan) => {
          const isFeatured = plan.slug === "android-keys";
          const computedPrice = formatPrice(plan.priceLabel, pack.multiplier);
          const isCustom = computedPrice === "Custom";

          return (
            <div
              key={plan.slug}
              className={`rounded-2xl p-4 sm:p-5 xl:p-4 2xl:p-6 flex flex-col justify-between transition border ${
                isFeatured
                  ? "bg-gradient-to-b from-indigo-700 to-indigo-950 text-white border-indigo-500 shadow-lg"
                  : "bg-white text-navy border-indigo-100 hover:border-navy shadow-sm"
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`text-[11px] font-extrabold uppercase tracking-widest ${
                      isFeatured ? "text-sky-300" : "text-royal"
                    }`}
                  >
                    {plan.platform}
                  </span>
                  {plan.badge && (
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold shrink-0 ${
                        isFeatured ? "bg-amber text-slate-950" : "bg-navy text-white"
                      }`}
                    >
                      {plan.badge}
                    </span>
                  )}
                </div>

                <h3 className="mt-2.5 text-xl font-extrabold">{plan.name}</h3>
                <div className="mt-3 flex flex-wrap items-baseline gap-2">
                  <span
                    className={`text-3xl sm:text-4xl font-extrabold ${
                      isFeatured ? "text-amber-warm" : "text-navy"
                    }`}
                  >
                    {computedPrice}
                  </span>
                  <span className={`text-xs ${isFeatured ? "text-indigo-200" : "text-slate-500"}`}>
                    {isCustom ? plan.unitLabel : `per key · ${pack.suffix}`}
                  </span>
                </div>

                <ul
                  className={`mt-5 space-y-2 border-t pt-4 ${
                    isFeatured ? "border-white/15" : "border-slate-100"
                  }`}
                >
                  {plan.highlights.map((pt) => (
                    <li key={pt} className="flex items-start gap-2 text-sm">
                      <Check
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          isFeatured ? "text-sky-300" : "text-royal"
                        }`}
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onOpenContact(plan.name)}
                className="cta-dark mt-6 w-full h-11 rounded-xl font-bold inline-flex items-center justify-center gap-2 text-sm"
              >
                <KeyholeIcon className="w-5 h-5" />
                <span>Order {plan.name}</span>
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
