import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import en from "./locales/en.json";
import enPages from "./locales/pages/en.json";

export type SupportedLocale = "en" | "ar" | "zh" | "de" | "fr" | "it" | "ru";

const LOCALE_LOADERS: Record<
  Exclude<SupportedLocale, "en">,
  () => Promise<[Record<string, unknown>, Record<string, unknown>]>
> = {
  ar: () =>
    Promise.all([
      import("./locales/ar.json").then((m) => m.default),
      import("./locales/pages/ar.json").then((m) => m.default),
    ]),
  zh: () =>
    Promise.all([
      import("./locales/zh.json").then((m) => m.default),
      import("./locales/pages/zh.json").then((m) => m.default),
    ]),
  de: () =>
    Promise.all([
      import("./locales/de.json").then((m) => m.default),
      import("./locales/pages/de.json").then((m) => m.default),
    ]),
  fr: () =>
    Promise.all([
      import("./locales/fr.json").then((m) => m.default),
      import("./locales/pages/fr.json").then((m) => m.default),
    ]),
  it: () =>
    Promise.all([
      import("./locales/it.json").then((m) => m.default),
      import("./locales/pages/it.json").then((m) => m.default),
    ]),
  ru: () =>
    Promise.all([
      import("./locales/ru.json").then((m) => m.default),
      import("./locales/pages/ru.json").then((m) => m.default),
    ]),
};

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en, pages: enPages },
  },
  lng: "en",
  fallbackLng: "en",
  interpolation: {
    escapeValue: false,
  },
});

export async function ensureLanguageLoaded(lng: string): Promise<void> {
  if (lng === "en" || i18n.hasResourceBundle(lng, "translation")) return;
  const loader = LOCALE_LOADERS[lng as Exclude<SupportedLocale, "en">];
  if (!loader) return;
  const [translation, pages] = await loader();
  i18n.addResourceBundle(lng, "translation", translation, true, true);
  i18n.addResourceBundle(lng, "pages", pages, true, true);
}

export default i18n;
