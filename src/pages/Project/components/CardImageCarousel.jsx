import StatusBadge from "./StatusBadge";

const CardImageCarousel = ({ project, className = "aspect-[16/10]" }) => {
  const images = project.images || [];

  return (
    <div className={`relative w-full bg-black/50 overflow-hidden ${className}`}>
      {images.length > 0 ? (
        <img
          src={images[0]}
          alt={`${project.title} screenshot`}
          width="600"
          height="375"
          loading="lazy"
          className="w-full h-full object-cover block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
        />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-white/[0.02] to-white/[0.05]" />
      )}

      {project.status === "in-progress" && <StatusBadge />}
    </div>
  );
};

export default CardImageCarousel;
