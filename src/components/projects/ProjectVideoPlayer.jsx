export default function ProjectVideoPlayer({ src, title }) {
  return (
    <div className="overflow-hidden rounded-t-2xl border-b border-sapphire-soft/40 bg-sapphire-night">
      <video
        src={src}
        title={title}
        autoPlay
        muted
        loop
        controls
        playsInline
        preload="metadata"
        className="aspect-video w-full object-cover"
      >
        Tu navegador no soporta la reproducción de video.
      </video>
    </div>
  );
}
