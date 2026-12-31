import { useEffect, useRef } from "react";
import "./MenuCard.css";

function MenuClip({ scene }) {
  const ref = useRef(null);

  useEffect(() => {
    const video = ref.current;
    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!reducedMotion || typeof IntersectionObserver === "undefined") return;
    let visible = false;

    function updatePlayback() {
      if (visible && !reducedMotion.matches) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updatePlayback();
    });
    observer.observe(video);
    reducedMotion.addEventListener("change", updatePlayback);
    return () => {
      observer.disconnect();
      reducedMotion.removeEventListener("change", updatePlayback);
      video.pause();
    };
  }, []);

  return (
    <video
      ref={ref}
      className="absolute inset-0 h-full w-full object-cover motion-reduce:hidden"
      src={`/videos/menu/${scene}.mp4`}
      poster={`/images/menu/${scene}.jpg`}
      preload="none"
      muted
      loop
      playsInline
    />
  );
}

export function MenuCard({ item, onSelect }) {
  const Icon = item.icon;
  return (
    <button
      type="button"
      onClick={() => onSelect(item.to)}
      className="group flex min-w-0 flex-col rounded-xl lg:rounded-2xl border border-slate-200 bg-slate-50 text-left transition hover:border-royal hover:shadow-md focus-visible:border-royal"
    >
      <span className="relative block w-full overflow-hidden rounded-t-[11px] lg:rounded-t-[15px] aspect-[2/1] bg-slate-200" aria-hidden="true">
        <span className="menu-preview absolute inset-0" data-scene={item.scene}>
          <img
            className="block h-full w-full object-cover"
            src={`/images/menu/${item.scene}.jpg`}
            alt=""
            width="480"
            height="240"
          />
          {item.video && <MenuClip scene={item.scene} />}
        </span>
        <span className="absolute bottom-2 left-2 hidden lg:inline-flex rounded-lg bg-navy/90 p-1.5 text-white">
          <Icon className="w-4 h-4" />
        </span>
        <span className="absolute bottom-2 right-2 hidden lg:block rounded-full bg-white/95 px-2 py-1 text-[10px] font-extrabold uppercase tracking-wide text-royal">
          {item.tag}
        </span>
      </span>
      <span className="flex flex-1 items-center gap-1.5 px-2.5 py-2.5 text-[13px] sm:text-sm lg:text-base font-bold leading-tight text-navy group-hover:text-royal">
        <Icon className="w-4 h-4 shrink-0 text-royal lg:hidden" aria-hidden="true" />
        {item.label}
      </span>
    </button>
  );
}
