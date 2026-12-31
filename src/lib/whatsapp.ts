import { BRAND_CONTACT } from "@/data/brand";

export const whatsappUrl = (message: string): string =>
  `https://wa.me/${BRAND_CONTACT.whatsappDigits}?text=${encodeURIComponent(message)}`;

export const trackWhatsAppClick = (
  tracking: string,
  label: string,
  pagePath: string,
  logFirstParty = false
) => {
  if (typeof window === "undefined") return;
  const w = window as unknown as {
    gtag?: (...args: unknown[]) => void;
    GOOGLE_ADS_CONVERSION_ID?: string;
    dataLayer?: unknown[];
    fbq?: (...args: unknown[]) => void;
    sessionStorage?: Storage;
  };
  const payload = {
    cta_id: tracking,
    cta_label: label,
    page_path: pagePath,
    destination: "whatsapp",
  };
  try {
    if (typeof w.gtag === "function") {
      w.gtag("event", "whatsapp_click", {
        ...payload,
        event_category: "engagement",
        event_label: tracking,
        transport_type: "beacon",
      });
      if (w.GOOGLE_ADS_CONVERSION_ID) {
        w.gtag("event", "conversion", {
          send_to: w.GOOGLE_ADS_CONVERSION_ID,
          event_callback: () => {},
        });
      }
    }
    w.dataLayer = w.dataLayer || [];
    w.dataLayer.push({ event: "whatsapp_click", ...payload });
    if (typeof w.fbq === "function") {
      w.fbq("trackCustom", "WhatsAppClick", payload);
    }
  } catch {
    // Never block outbound navigation
  }

  if (!logFirstParty) return;
  try {
    const sessionId =
      w.sessionStorage?.getItem("aziza_session_id") ||
      (() => {
        const id = `s_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
        try {
          w.sessionStorage?.setItem("aziza_session_id", id);
        } catch {
          // ignore storage quota errors
        }
        return id;
      })();
    void import("@/lib/supabase-lazy").then(({ loadSupabase }) =>
      loadSupabase().then((supabase) =>
        supabase.from("ab_events").insert({
          session_id: sessionId,
          path: pagePath,
          experiment: "investors_lp",
          variant: tracking,
          event_type: "whatsapp_click",
          language: typeof navigator !== "undefined" ? navigator.language : null,
        })
      )
    );
  } catch {
    // ignore analytics errors
  }
};

/** React 18 safe lowercase fetchpriority attribute helper (avoids SSR camelCase warnings). */
export const highPriorityImgProps = { fetchpriority: "high" } as Record<string, string>;
