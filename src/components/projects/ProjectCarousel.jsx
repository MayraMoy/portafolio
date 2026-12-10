import { Children, useRef, useState } from "react";

function getCircularOffset(index, activeIndex, total) {
  if (total <= 1) return 0;
  let diff = index - activeIndex;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  return diff;
}

export default function ProjectCarousel({ header, children }) {
  const items = Children.toArray(children);
  const total = items.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileIndex, setMobileIndex] = useState(0);
  const mobileContainerRef = useRef(null);

  const handleMobileScroll = () => {
    const container = mobileContainerRef.current;
    const firstChild = container?.children[0];
    if (!container || !firstChild || total === 0) return;

    const step = firstChild.offsetWidth + 16; // gap-4 = 16px
    const nextIndex = Math.round(container.scrollLeft / step);
    setMobileIndex(Math.max(0, Math.min(total - 1, nextIndex)));
  };

  const scrollMobileTo = (index) => {
    const container = mobileContainerRef.current;
    const target = container?.children[index];
    if (!container || !target) return;

    container.scrollTo({
      left: target.offsetLeft - 24,
      behavior: "smooth",
    });
    setMobileIndex(index);
  };

  return (
    <div>
      <div className="max-w-2xl">{header}</div>

      {/* Mobile: swipeable horizontal carousel matching Services */}
      <div className="mt-8 lg:hidden">
        <div
          ref={mobileContainerRef}
          onScroll={handleMobileScroll}
          className="no-scrollbar -mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pt-2 pb-6 scroll-smooth"
        >
          {items.map((child, index) => (
            <div key={index} className="w-[88%] shrink-0 snap-center">
              {child}
            </div>
          ))}
        </div>

        {total > 1 && (
          <div
            className="flex items-center justify-center gap-2"
            aria-label="Navegación de proyectos"
          >
            {items.map((_, index) => {
              const isActive = index === mobileIndex;
              return (
                <button
                  key={index}
                  type="button"
                  onClick={() => scrollMobileTo(index)}
                  aria-label={`Ver proyecto ${index + 1}`}
                  aria-current={isActive ? "true" : "false"}
                  className={`h-2 rounded-full transition-all ${
                    isActive
                      ? "w-6 bg-sapphire"
                      : "w-2 bg-sapphire-soft hover:bg-sapphire-muted"
                  }`}
                />
              );
            })}
          </div>
        )}
      </div>

      {/* Desktop: 3D Coverflow carousel */}
      <div
        className="relative mt-8 hidden items-center justify-center overflow-hidden py-8 lg:flex"
        style={{ perspective: "1200px" }}
      >
        <div className="invisible w-[82%] max-w-4xl" aria-hidden="true">
          {items[activeIndex]}
        </div>

        {items.map((child, index) => {
          const offset = getCircularOffset(index, activeIndex, total);
          const isCenter = offset === 0;
          const isLeft = offset === -1;
          const isRight = offset === 1;

          let transform = "translateX(0) scale(0.75) rotateY(0deg)";
          let stateClasses = "pointer-events-none z-0 opacity-0";

          if (isCenter) {
            transform = "translateX(0%) scale(1) rotateY(0deg)";
            stateClasses = "z-20 opacity-100";
          } else if (isLeft) {
            transform = "translateX(-16%) scale(0.86) rotateY(14deg)";
            stateClasses =
              "z-10 cursor-pointer opacity-65 hover:opacity-85";
          } else if (isRight) {
            transform = "translateX(16%) scale(0.86) rotateY(-14deg)";
            stateClasses =
              "z-10 cursor-pointer opacity-65 hover:opacity-85";
          }

          return (
            <div
              key={index}
              onClick={!isCenter ? () => setActiveIndex(index) : undefined}
              style={{ transform, transformStyle: "preserve-3d" }}
              className={`absolute w-[82%] max-w-4xl transition-all duration-500 ease-out ${stateClasses}`}
            >
              <div className={!isCenter ? "pointer-events-none" : undefined}>
                {child}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
