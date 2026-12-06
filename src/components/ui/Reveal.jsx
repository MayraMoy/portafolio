import { useRevealOnScroll } from "../../hooks/useRevealOnScroll";

export default function Reveal({
  children,
  delay = 0,
  className = "",
}) {
  const { ref, isVisible } = useRevealOnScroll();

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transform-gpu transition-all duration-700 ease-out ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}
