import { useEffect } from "react";
import { Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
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

  const changeLanguage = async (lng: string) => {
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
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          data-lang-switcher="true"
          aria-label={`Change language, current: ${currentLanguage.name}`}
          className={`min-h-[40px] px-2.5 gap-1.5 text-sm font-medium rounded-none ${
            inverted
              ? "text-white hover:bg-white/10 hover:text-white"
              : "text-foreground hover:bg-secondary hover:text-foreground"
          }`}
        >
          <Globe className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{currentLanguage.short}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-[148px]">
        {SUPPORTED_LANGUAGES.map((lang) => (
          <DropdownMenuItem
            key={lang.code}
            onClick={() => void changeLanguage(lang.code)}
            data-lang-option={lang.code}
            className={
              i18n.language === lang.code
                ? "bg-secondary font-semibold text-foreground"
                : "text-foreground"
            }
          >
            <span className="inline-block w-7 text-xs font-medium text-muted-foreground">
              {lang.short}
            </span>
            <span>{lang.name}</span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
