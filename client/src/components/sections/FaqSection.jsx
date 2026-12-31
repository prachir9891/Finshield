import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { KeyholeIcon } from "../BrandMark";

export function FaqSection({ faqs, onOpenContact }) {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section
      id="faq"
      className="section-gut py-14 lg:py-20 bg-[#f8fafc] text-navy border-t border-slate-200"
    >
      <div className="grid grid-cols-1 lg:grid-cols-[0.75fr_1.25fr] items-start gap-8 lg:gap-14">
        {/* Sticky Left Header */}
        <div className="lg:sticky lg:top-28">
          <span className="inline-block rounded-full bg-indigo-100 px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.18em] text-royal">
            FAQ
          </span>
          <h2 className="mt-3 text-[clamp(28px,3.6vw,46px)] font-extrabold leading-[1.04]">
            EMI locker FAQs
          </h2>
          <p className="mt-2.5 text-base text-slate-600">
            Simple answers before you buy keys or build your own app.
          </p>
          <button
            type="button"
            onClick={() => onOpenContact("General Inquiry")}
            className="cta-dark mt-5 inline-flex h-12 items-center gap-2.5 rounded-[10px] pl-4 pr-5 py-2.5 text-base font-bold transition"
          >
            <KeyholeIcon className="w-5 h-5" />
            <span>Contact Us</span>
          </button>
        </div>

        {/* Compact Animated Accordion */}
        <div className="space-y-2.5">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            const numLabel = String(idx + 1).padStart(2, "0");

            return (
              <div
                key={faq._id || faq.question}
                className={`group relative overflow-hidden rounded-2xl border transition-all duration-300 ease-out ${
                  isOpen
                    ? "border-navy bg-white shadow-md"
                    : "border-slate-200 bg-white/95 hover:border-indigo-300 hover:shadow-sm"
                }`}
              >
                {/* Animated left gradient accent bar */}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-royal via-sky-400 to-amber-warm origin-top transition-transform duration-300 ease-out ${
                    isOpen ? "scale-y-100" : "scale-y-0"
                  }`}
                />

                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  className="w-full flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 text-left"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-extrabold transition-colors duration-300 ${
                        isOpen
                          ? "bg-navy text-amber-warm"
                          : "bg-indigo-50 text-royal group-hover:bg-indigo-100"
                      }`}
                    >
                      {numLabel}
                    </span>
                    <span
                      className={`text-[15px] sm:text-base font-bold transition-colors duration-200 ${
                        isOpen ? "text-navy" : "text-navy/90 group-hover:text-royal"
                      }`}
                    >
                      {faq.question}
                    </span>
                  </div>

                  <span
                    className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                      isOpen
                        ? "bg-navy text-white rotate-180"
                        : "bg-slate-100 text-navy group-hover:bg-indigo-50 group-hover:text-royal"
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </span>
                </button>

                {/* Smooth CSS-Grid height + fade reveal */}
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div
                      className={`px-4 sm:px-5 pb-4 sm:pl-[58px] text-sm sm:text-[15px] text-slate-600 leading-relaxed transition-transform duration-300 ease-out ${
                        isOpen ? "translate-y-0" : "-translate-y-1"
                      }`}
                    >
                      {faq.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
