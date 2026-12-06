import { Children, useRef, useState } from "react";

const BREAKPOINT_CLASSES = {
  md: {
    2: "md:mx-0 md:grid md:grid-cols-2 md:gap-8 md:overflow-visible md:px-0 md:pb-0",
    3: "md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0",
    item: "md:w-auto md:shrink md:snap-none",
    dots: "md:hidden",
  },
  lg: {
    2: "lg:mx-0 lg:grid lg:grid-cols-2 lg:gap-8 lg:overflow-visible lg:px-0 lg:pb-0",
    3: "lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:px-0 lg:pb-0",
    item: "lg:w-auto lg:shrink lg:snap-none",
    dots: "lg:hidden",
  },
};

export default function ResponsiveCardGrid({
  children,
  desktopBreakpoint = "md",
  columns = 2,
  className = "",
}) {
  const items = Children.toArray(children);
  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const classes = BREAKPOINT_CLASSES[desktopBreakpoint] || BREAKPOINT_CLASSES.md;
  const gridClass = classes[columns] || classes[2];

  const handleScroll = () => {
    const container = containerRef.current;
    if (!container || items.length === 0) return;

    const firstChild = container.children[0];
    if (!firstChild) return;

    const step = firstChild.offsetWidth + 16; // gap-4 = 16px
    const nextIndex = Math.round(container.scrollLeft / step);
    const clamped = Math.max(0, Math.min(items.length - 1, nextIndex));
    setActiveIndex(clamped);
  };

  const scrollToIndex = (index) => {
    const container = containerRef.current;
    const target = container?.children[index];
    if (!container || !target) return;

    container.scrollTo({
      left: target.offsetLeft - 24,
      behavior: "smooth",
    });
    setActiveIndex(index);
  };

  return (
    <div className={className}>
      <div
        ref={containerRef}
        onScroll={handleScroll}
        className={`no-scrollbar -mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 scroll-smooth ${gridClass}`}
      >
        {items.map((child, index) => (
          <div
            key={index}
            className={`w-[88%] shrink-0 snap-center ${classes.item}`}
          >
            {child}
          </div>
        ))}
      </div>

      {items.length > 1 && (
        <div
          className={`mt-4 flex items-center justify-center gap-2 ${classes.dots}`}
          aria-label="Navegación de tarjetas"
        >
          {items.map((_, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={index}
                type="button"
                onClick={() => scrollToIndex(index)}
                aria-label={`Ver tarjeta ${index + 1}`}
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
  );
}
