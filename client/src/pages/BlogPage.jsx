import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Check, ArrowRight, ArrowLeft, Play, Pause } from "lucide-react";
import { api } from "../lib/api";
import { KeyholeIcon } from "../components/BrandMark";

const FALLBACK_POSTS = [
  {
    slug: "how-emi-device-locking-reduces-defaults",
    tag: "Operations",
    title: "How Visual EMI Reminders Cut Overdue Cycles by 68%",
    summary:
      "Automated pre-due banners prompt timely UPI settlement days before a lock is ever required.",
    readTime: "3 min read",
    image: "/images/blog/emi-reminders.jpg",
    steps: [
      { label: "01 · EMI Reminder", detail: "T-3 day alert banner appears on phone" },
      { label: "02 · Secure Pay", detail: "Overdue screen shows 1-tap UPI Pay Now" },
      { label: "03 · Unlocked", detail: "Device unlocks automatically within seconds" }
    ],
    points: [
      "Send gentle T-3 day on-screen notices automatically.",
      "Escalate to full-screen pay-now prompt only when overdue.",
      "Keep emergency SOS and incoming support calls active."
    ]
  },
  {
    slug: "google-dlc-vs-enterprise-android-keys",
    tag: "Platform",
    title: "Google DLC vs Custom Android Keys: Which Fits Your Fleet?",
    summary:
      "Choose Google Device Lock Controller for certified OEMs or universal Android keys for every brand in your showroom.",
    readTime: "4 min read",
    image: "/images/blog/dlc-vs-android.jpg",
    steps: [
      { label: "01 · Google DLC", detail: "IMEI binds via cloud controller at setup" },
      { label: "02 · Android QR", detail: "30-second QR scan works across all brands" },
      { label: "03 · Final Release", detail: "1-click permanent unlock after last EMI" }
    ],
    points: [
      "Google DLC binds directly to IMEI during factory setup.",
      "Standard Android keys work across all OEMs via QR setup.",
      "Both release cleanly with one click on the final EMI."
    ]
  },
  {
    slug: "ev-scooter-park-safe-immobilization",
    tag: "EV Mobility",
    title: "Park-Safe EV Immobilization Without Affecting Live Rides",
    summary:
      "Telematics locks wait until speed is 0 km/h and ignition is off before disabling the next start.",
    readTime: "3 min read",
    image: "/images/blog/ev-park-safe.jpg",
    steps: [
      { label: "01 · Moving Ride", detail: "Stays unlocked & safe while scooter runs" },
      { label: "02 · Parked 0 km/h", detail: "Blocks next ignition start if EMI is overdue" },
      { label: "03 · GPS & Unlock", detail: "Live location ping + instant pay unlock" }
    ],
    points: [
      "Never interrupts a moving electric two-wheeler.",
      "Blocks next ignition start until overdue EMI clears.",
      "Streams live GPS coordinates and battery telemetry."
    ]
  }
];

function enrichPost(post) {
  const fallback = FALLBACK_POSTS.find((f) => f.slug === post.slug) || FALLBACK_POSTS[0];
  return {
    ...fallback,
    ...post,
    image: post.image || fallback.image,
    steps: post.steps?.length ? post.steps : fallback.steps
  };
}

function WorkflowStrip({ steps, activeStep, onSelect, autoPlay, onToggleAuto }) {
  return (
    <div className="mt-5 rounded-2xl border border-indigo-100 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-royal">
          Visual Step-by-Step Flow
        </span>
        <button
          type="button"
          onClick={onToggleAuto}
          className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-extrabold text-royal hover:bg-indigo-100 transition"
        >
          {autoPlay ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
          <span>{autoPlay ? "Pause" : "Auto-play"}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {steps.map((step, idx) => {
          const active = activeStep === idx;
          return (
            <button
              key={step.label}
              type="button"
              onClick={() => onSelect(idx)}
              className={`relative overflow-hidden rounded-xl border p-3 text-left transition-all duration-300 ${
                active
                  ? "border-navy bg-navy text-white shadow-md"
                  : "border-slate-200 bg-slate-50 text-navy hover:border-indigo-300"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`text-xs font-extrabold ${
                    active ? "text-amber-warm" : "text-royal"
                  }`}
                >
                  {step.label}
                </span>
                <span
                  className={`h-2 w-2 rounded-full transition ${
                    active ? "bg-amber-warm animate-pulse" : "bg-slate-300"
                  }`}
                />
              </div>
              <p
                className={`mt-1 text-xs leading-relaxed ${
                  active ? "text-slate-200" : "text-slate-600"
                }`}
              >
                {step.detail}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function BlogPage({ onOpenContact }) {
  const { slug } = useParams();
  const [posts, setPosts] = useState(FALLBACK_POSTS);
  const [tag, setTag] = useState("All");
  const [checkedPts, setCheckedPts] = useState({});
  const [activeStep, setActiveStep] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    api
      .getPosts()
      .then((res) => {
        if (res?.data?.length) setPosts(res.data.map(enrichPost));
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    setActiveStep(0);
  }, [slug]);

  useEffect(() => {
    if (!slug || !autoPlay) return undefined;
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 3);
    }, 2800);
    return () => clearInterval(timer);
  }, [slug, autoPlay]);

  if (slug) {
    const activePost = enrichPost(posts.find((p) => p.slug === slug) || posts[0]);
    return (
      <main className="section-gut py-12 lg:py-16 bg-[#f8fafc] text-navy">
        <Link to="/blog" className="inline-flex items-center gap-1.5 text-sm font-bold text-royal hover:underline">
          <ArrowLeft className="w-4 h-4" />
          <span>All field guides</span>
        </Link>
        <article key={activePost.slug} className="mt-5 max-w-3xl fade-slide-up">
          <div className="flex items-center gap-3 text-xs font-extrabold uppercase tracking-wider">
            <span className="rounded-full bg-navy px-3 py-1 text-amber-warm">{activePost.tag}</span>
            <span className="text-slate-500">{activePost.readTime}</span>
          </div>
          <h1 className="mt-3 text-[clamp(28px,4vw,46px)] font-extrabold leading-[1.06]">
            {activePost.title}
          </h1>
          <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed">{activePost.summary}</p>

          {/* Visual Explainer Diagram + Interactive Animated Step Strip */}
          <div className="mt-6 group overflow-hidden rounded-2xl border border-indigo-100 bg-white shadow-sm">
            <div className="overflow-hidden aspect-[16/9] bg-slate-100">
              <img
                src={activePost.image}
                alt={activePost.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </div>
          </div>

          <WorkflowStrip
            steps={activePost.steps}
            activeStep={activeStep}
            onSelect={(idx) => {
              setAutoPlay(false);
              setActiveStep(idx);
            }}
            autoPlay={autoPlay}
            onToggleAuto={() => setAutoPlay((v) => !v)}
          />

          <p className="mt-6 text-xs font-extrabold uppercase tracking-[0.18em] text-royal">
            Key Takeaways (tap to check off)
          </p>
          <div className="mt-3 space-y-2.5">
            {(activePost.points || []).map((pt) => {
              const checked = Boolean(checkedPts[pt]);
              return (
                <button
                  key={pt}
                  type="button"
                  onClick={() => setCheckedPts((prev) => ({ ...prev, [pt]: !prev[pt] }))}
                  className={`w-full flex items-start gap-3 rounded-2xl border p-4 text-left transition-all duration-200 ${
                    checked
                      ? "border-navy bg-navy text-white shadow"
                      : "border-slate-200 bg-white text-navy hover:border-navy"
                  }`}
                >
                  <Check
                    className={`w-5 h-5 shrink-0 mt-0.5 transition-transform duration-200 ${
                      checked ? "text-amber-warm scale-110" : "text-royal"
                    }`}
                  />
                  <span className="text-sm sm:text-base font-bold">{pt}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => onOpenContact("Live Demo")}
            className="cta-dark mt-6 inline-flex h-12 items-center gap-2 rounded-[10px] pl-3.5 pr-5 py-2.5 text-base font-bold"
          >
            <KeyholeIcon className="w-5 h-5" />
            <span>Talk to Our Team</span>
          </button>
        </article>
      </main>
    );
  }

  const tags = ["All", ...new Set(posts.map((p) => p.tag))];
  const visible = tag === "All" ? posts : posts.filter((p) => p.tag === tag);
  const [featuredRaw, ...restRaw] = visible;
  const featured = featuredRaw ? enrichPost(featuredRaw) : null;
  const rest = restRaw.map(enrichPost);

  return (
    <main className="section-gut py-12 lg:py-16 bg-[#eef2ff] text-navy">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <span className="inline-block rounded-full bg-indigo-100 px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.18em] text-royal">
            Insights
          </span>
          <h1 className="mt-3 text-[clamp(30px,4vw,52px)] font-extrabold leading-[1.04]">
            EMI Locker Field Guides
          </h1>
        </div>
        <div className="flex flex-wrap gap-1.5 rounded-2xl bg-navy p-1.5 shadow">
          {tags.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTag(t)}
              className={`rounded-xl px-3.5 py-2.5 min-h-11 text-xs font-extrabold uppercase tracking-wider transition ${
                tag === t ? "bg-white text-navy" : "text-slate-300 hover:text-white"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Featured Lead Card */}
      {featured && (
        <div
          key={featured.slug}
          className="fade-slide-up group mt-8 rounded-2xl border border-indigo-100 bg-white p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-6 items-center shadow-sm hover:shadow-md transition-shadow duration-300"
        >
          <div>
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs font-bold uppercase tracking-wider">
              <span className="rounded-full bg-navy px-3 py-1 text-amber-warm">
                Featured · {featured.tag}
              </span>
              <span className="text-slate-500">{featured.readTime}</span>
            </div>
            <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold leading-tight text-navy">
              {featured.title}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
              {featured.summary}
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {featured.steps.map((s) => (
                <span
                  key={s.label}
                  className="inline-flex items-center gap-1 rounded-full bg-indigo-50 border border-indigo-100 px-2.5 py-1 text-[11px] font-bold text-royal"
                >
                  {s.label}
                </span>
              ))}
            </div>
            <Link
              to={`/blog/${featured.slug}`}
              className="cta-dark mt-5 inline-flex h-11 items-center gap-2 rounded-xl px-5 text-sm font-bold"
            >
              <span>Read full guide</span>
              <ArrowRight className="w-4 h-4 text-amber-warm transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <Link
            to={`/blog/${featured.slug}`}
            className="block overflow-hidden rounded-2xl border border-indigo-100 bg-slate-50 aspect-[16/9]"
          >
            <img
              src={featured.image}
              alt={featured.title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </Link>
        </div>
      )}

      {/* Remaining Grid */}
      {rest.length > 0 && (
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
          {rest.map((post, idx) => (
            <div
              key={post.slug}
              style={{ animationDelay: `${(idx + 1) * 70}ms` }}
              className="fade-slide-up group rounded-2xl border border-indigo-100 bg-white overflow-hidden flex flex-col justify-between shadow-sm hover:border-navy hover:shadow-md transition-all duration-300"
            >
              <Link
                to={`/blog/${post.slug}`}
                className="block overflow-hidden bg-slate-50 aspect-[16/9] border-b border-indigo-100"
              >
                <img
                  src={post.image}
                  alt={post.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </Link>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider">
                    <span className="text-royal">{post.tag}</span>
                    <span className="text-slate-400">{post.readTime}</span>
                  </div>
                  <h2 className="mt-2 text-lg sm:text-xl font-extrabold leading-snug text-navy">
                    {post.title}
                  </h2>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{post.summary}</p>
                </div>

                <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between gap-2">
                  <Link
                    to={`/blog/${post.slug}`}
                    className="cta-dark inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold"
                  >
                    <span>Read guide</span>
                    <ArrowRight className="w-3.5 h-3.5 text-amber-warm transition-transform group-hover:translate-x-0.5" />
                  </Link>
                  <span className="text-[11px] font-bold text-slate-500">
                    {post.steps.length} visual steps
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
