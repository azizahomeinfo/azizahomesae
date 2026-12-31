import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "article" | "section" | "figure" | "li";
}

/**
 * Progressive-enhancement scroll reveal.
 * - Renders fully visible on SSR and initial paint (zero hydration mismatch, zero invisible bands).
 * - When the user scrolls to below-the-fold elements, applies a subtle 18px opacity/transform
 *   entrance once. Respects prefers-reduced-motion.
 */
export const Reveal = ({
  children,
  className,
  delay = 0,
  as: Tag = "div",
}: RevealProps) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [phase, setPhase] = useState<"idle" | "armed" | "shown">("idle");

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === "undefined") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setPhase("shown");
      return;
    }
    const rect = el.getBoundingClientRect();
    // Elements already in viewport animate gently from initial paint or stay visible
    if (rect.top < window.innerHeight * 0.92) {
      setPhase("shown");
      return;
    }
    setPhase("armed");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setPhase("shown");
            observer.disconnect();
            break;
          }
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as never}
      style={delay > 0 ? { transitionDelay: `${delay}ms` } : undefined}
      className={cn(
        "az-reveal",
        phase === "armed" && "az-reveal-armed",
        phase === "shown" && "az-reveal-shown",
        className
      )}
    >
      {children}
    </Tag>
  );
};

export default Reveal;
