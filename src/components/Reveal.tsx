import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "article" | "section" | "figure" | "li";
}

/**
 * Progressive-enhancement architectural entrance.
 * Content is ALWAYS visible by default (never trapped at opacity: 0 on fast scroll,
 * full-page captures, or SSR). When an element enters the viewport on scroll, a single
 * subtle GPU transform+opacity entrance plays once. Reduced-motion safe.
 */
export const Reveal = ({
  children,
  className,
  delay = 0,
  as: Tag = "div",
}: RevealProps) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === "undefined") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    const trigger = () => setEntered(true);

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.98) {
      trigger();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            trigger();
            observer.disconnect();
            break;
          }
        }
      },
      { rootMargin: "120px 0px 120px 0px", threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as never}
      style={entered && delay > 0 ? { animationDelay: `${delay}ms` } : undefined}
      className={cn(entered && "az-enter", className)}
    >
      {children}
    </Tag>
  );
};

export default Reveal;
