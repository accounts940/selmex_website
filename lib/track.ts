"use client";

import { track as vercelTrack } from "@vercel/analytics";

/**
 * Business events, sent to Vercel Analytics (cookieless) and — only after the visitor
 * accepts cookies — to Google Analytics 4 if NEXT_PUBLIC_GA_ID is set.
 *
 *  enquiry_submitted · whatsapp_click · phone_click · email_click · catalogue_download · directions_click
 */
type Props = Record<string, string | number | boolean | null>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function track(event: string, props: Props = {}) {
  try {
    vercelTrack(event, props);
  } catch {}
  try {
    window.gtag?.("event", event, props);
  } catch {}
}
