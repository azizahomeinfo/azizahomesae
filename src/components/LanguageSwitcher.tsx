import { useEffect, useRef, useState } from "react";
import { Globe } from "lucide-react";
import { useTranslation } from "react-i18next";
import { ensureLanguageLoaded } from "@/i18n/config";

const SUPPORTED_LANGUAGES = [
  { code: "en", short: "EN", name: "English" },
  { code: "ar", short: "AR", name: "العربية" },
  { code: "zh", short: "ZH", name: "中文" },
  { code: "de", short: "DE", name: "Deutsch" },
  { code: "fr", short: "FR", name: "Français" },
  { code: "it", short: "IT", name: "Italiano" },
  { code: "ru", short: "RU", name: "Русский" },
] as const;

const VALID_CODES = new Set<string>(SUPPORTED_LANGUAGES.map((l) => l.code));

const applyDocumentLanguage = (lng: string) => {
  if (typeof document === "undefined") return;
  document.documentElement.dir = lng === "ar" ? "rtl" : "ltr";
  document.documentElement.lang = lng;
};

interface LanguageSwitcherProps {
  inverted?: boolean;
}

export const LanguageSwitcher = ({ inverted = false }: LanguageSwitcherProps) => {
  const { i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Sync ?lang=xx or previously saved language strictly after hydration (keeps SSR markup exact)
  useEffect(() => {
    if (typeof window === "undefined") return;
    let cancelled = false;
    const paramLang = new URLSearchParams(window.location.search).get("lang")?.toLowerCase();
    const storedLang = (() => {
      try {
        return window.localStorage.getItem("aziza_lang")?.toLowerCase() ?? null;
      } catch {
        return null;
      }
    })();
    const target =
      paramLang && VALID_CODES.has(paramLang)
        ? paramLang
        : storedLang && VALID_CODES.has(storedLang)
          ? storedLang
          : null;

    if (target && target !== i18n.language) {
      void ensureLanguageLoaded(target).then(() => {
        if (cancelled) return;
        void i18n.changeLanguage(target);
        applyDocumentLanguage(target);
      });
    } else {
      applyDocumentLanguage(i18n.language || "en");
    }

    return () => {
      cancelled = true;
    };
  }, [i18n]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const changeLanguage = async (lng: string) => {
    setOpen(false);
    await ensureLanguageLoaded(lng);
    await i18n.changeLanguage(lng);
    applyDocumentLanguage(lng);
    try {
      window.localStorage.setItem("aziza_lang", lng);
    } catch {
      // ignore storage restrictions
    }
  };

  const currentLanguage =
    SUPPORTED_LANGUAGES.find((lang) => lang.code === i18n.language) || SUPPORTED_LANGUAGES[0];

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        data-lang-switcher="true"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Change language, current: ${currentLanguage.name}`}
        className={`inline-flex items-center justify-center min-h-[44px] min-w-[44px] px-2.5 gap-1.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
          inverted
            ? "text-white hover:bg-white/10"
            : "text-foreground hover:bg-secondary"
        }`}
      >
        <Globe className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{currentLanguage.short}</span>
      </button>

      {open && (
        <div
          role="menu"
          aria-label="Select language"
          className="absolute end-0 top-full mt-1 z-50 min-w-[156px] bg-background border border-foreground/15 py-1 shadow-md"
        >
          {SUPPORTED_LANGUAGES.map((lang) => {
            const active = i18n.language === lang.code;
            return (
              <button
                key={lang.code}
                type="button"
                role="menuitem"
                onClick={() => void changeLanguage(lang.code)}
                data-lang-option={lang.code}
                className={`w-full flex items-center text-start px-3.5 py-2.5 min-h-[40px] text-sm transition-colors ${
                  active
                    ? "bg-secondary font-semibold text-foreground"
                    : "text-foreground hover:bg-secondary/60"
                }`}
              >
                <span className="inline-block w-7 text-xs font-medium text-muted-foreground">
                  {lang.short}
                </span>
                <span>{lang.name}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
