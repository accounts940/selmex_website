/** Where the visitor came from (Google, an ad campaign, WhatsApp link…) — saved with the enquiry */
export function leadSource() {
  try {
    const KEY = "selmex:source";
    const saved = sessionStorage.getItem(KEY);
    if (saved) return JSON.parse(saved) as Record<string, string>;
    const q = new URLSearchParams(window.location.search);
    const src: Record<string, string> = {};
    for (const k of ["utm_source", "utm_medium", "utm_campaign", "gclid"]) {
      const v = q.get(k);
      if (v) src[k] = v.slice(0, 120);
    }
    if (document.referrer && !document.referrer.startsWith(window.location.origin)) src.referrer = document.referrer.slice(0, 300);
    sessionStorage.setItem(KEY, JSON.stringify(src));
    return src;
  } catch {
    return {};
  }
}
