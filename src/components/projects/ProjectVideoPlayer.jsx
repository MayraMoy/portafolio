import { useRef, useState } from "react";
import { FiLock, FiPause, FiPlay } from "react-icons/fi";

export default function ProjectVideoPlayer({ src, title, browserUrl }) {
  const videoRef = useRef(null);
  const [paused, setPaused] = useState(false);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play();
      setPaused(false);
    } else {
      video.pause();
      setPaused(true);
    }
  };

  return (
    <div className="group overflow-hidden rounded-xl border border-slate-300 bg-[#F1F3F4] shadow-sm">
      <div
        aria-hidden="true"
        className="flex items-center gap-3 border-b border-slate-200 bg-[#F1F3F4] px-3.5 py-2"
      >
        <div className="flex shrink-0 items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
        </div>

        <div className="flex min-w-0 flex-1 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-medium text-slate-600">
          <FiLock className="h-3 w-3 shrink-0 text-emerald-600" />
          <span className="truncate">{browserUrl || "demo / proyecto-web"}</span>
        </div>
      </div>

      <div className="relative bg-sapphire-night">
        <video
          ref={videoRef}
          src={src}
          title={title}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          onClick={togglePlayback}
          className="aspect-video w-full cursor-pointer object-cover"
        >
          Tu navegador no soporta la reproducción de video.
        </video>

        <button
          type="button"
          onClick={togglePlayback}
          aria-label={paused ? "Reproducir vista previa" : "Pausar vista previa"}
          className="absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-sapphire-night/75 text-white opacity-0 backdrop-blur-xs transition group-hover:opacity-100 focus:opacity-100"
        >
          {paused ? (
            <FiPlay className="h-3.5 w-3.5 translate-x-0.5" />
          ) : (
            <FiPause className="h-3.5 w-3.5" />
          )}
        </button>
      </div>
    </div>
  );
}
