import { useEffect, useRef, useState } from "react";
import { Film, Pause, Play, RotateCcw } from "lucide-react";

// Both films have three five-second chapters.
const chapterLength = 5;

function chapterAt(video) {
  return Math.min(2, Math.floor(video.currentTime / chapterLength));
}

export function FamilyVideo({ title, src, scenes, chapter, deviceState, onChapterChange }) {
  const videoRef = useRef(null);
  const started = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [ended, setEnded] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        video.pause();
      } else if (entry.intersectionRatio >= 0.55 && !started.current &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        started.current = true;
        video.play().catch(() => {});
      }
    }, { threshold: [0, 0.55] });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (deviceState !== "parked" && deviceState !== "reminder") started.current = true;
    if (chapterAt(video) !== chapter) {
      video.pause();
      video.currentTime = chapter * chapterLength;
      setEnded(false);
    }
    if (deviceState === "parked" || deviceState === "pending") {
      video.pause();
      if (deviceState === "parked") video.currentTime = 0;
    }
  }, [chapter, deviceState]);

  function play() {
    const video = videoRef.current;
    if (video.ended) video.currentTime = 0;
    video.play().catch((error) => {
      if (error.name === "NotSupportedError") setFailed(true);
    });
  }

  function selectChapter(index) {
    onChapterChange(index);
    if (!failed) {
      videoRef.current.currentTime = index * chapterLength;
      play();
    }
  }

  function updateChapter(event) {
    const index = chapterAt(event.currentTarget);
    if (index !== chapter || (deviceState === "parked" && event.type === "play")) {
      onChapterChange(index);
    }
  }

  return (
    <div className="mt-8 sm:mt-10 rounded-2xl sm:rounded-3xl bg-navy p-3 sm:p-6 text-white shadow-device">
      <div className="flex items-center justify-between gap-2 mb-4">
        <h3 className="flex items-center gap-2 text-base sm:text-xl font-extrabold leading-tight">
          <Film className="w-5 h-5 text-amber-warm shrink-0" />
          {title}
        </h3>
        {!failed && (
          <button
            type="button"
            onClick={() => playing ? videoRef.current.pause() : play()}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-white/10 border border-white/15 px-2.5 sm:px-4 min-h-11 text-xs sm:text-sm font-bold hover:bg-white/20"
          >
            {playing ? <Pause size={16} /> : ended ? <RotateCcw size={16} /> : <Play size={16} />}
            {playing ? "Pause" : ended ? "Replay" : "Play video"}
          </button>
        )}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-3 sm:gap-5 items-center">
        <div className="relative aspect-video bg-black rounded-xl overflow-hidden">
          <video
            ref={videoRef}
            src={src}
            aria-label={title}
            className="h-full w-full object-contain"
            poster={scenes[0].image}
            controls
            muted
            playsInline
            preload="metadata"
            onPlay={(event) => {
              started.current = true;
              setPlaying(true);
              setEnded(false);
              updateChapter(event);
            }}
            onPause={() => setPlaying(false)}
            onEnded={() => setEnded(true)}
            onTimeUpdate={updateChapter}
            onSeeked={updateChapter}
            onError={() => setFailed(true)}
          />
          {failed && (
            <img className="absolute inset-0 w-full h-full object-cover" src={scenes[chapter].image}
              alt={scenes[chapter].title} />
          )}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2">
          {scenes.map((scene, index) => (
            <button
              key={scene.title}
              type="button"
              aria-pressed={chapter === index}
              onClick={() => selectChapter(index)}
              className={`w-full rounded-xl border p-2.5 sm:p-3 text-left transition flex sm:flex-col lg:flex-row items-center sm:items-start lg:items-center gap-2.5 sm:gap-3 ${
                chapter === index
                  ? "bg-white text-navy border-white"
                  : "bg-white/[0.06] text-white border-white/10 hover:bg-white/10"
              }`}
            >
              <img src={scene.image} alt="" loading="lazy" className="h-12 w-16 sm:w-full sm:h-auto sm:aspect-video lg:h-14 lg:w-20 xl:h-16 xl:w-24 rounded-lg object-cover shrink-0" />
              <div>
                <span className="text-sm font-extrabold">{scene.title}</span>
                <p className={`mt-0.5 text-xs sm:text-sm ${chapter === index ? "text-slate-600" : "text-slate-300"}`}>
                  {scene.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
