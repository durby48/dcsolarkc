"use client";

import { useEffect, useRef } from "react";

/**
 * Cloudflare Turnstile widget (explicit rendering).
 * Reference: https://developers.cloudflare.com/turnstile/get-started/client-side-rendering/
 *
 * Loads Cloudflare's script once, renders the widget into a div, and hands
 * the token up through `onToken` (null again when it expires or errors, so
 * the form knows to wait for a fresh one). The site key is public by design
 * (`NEXT_PUBLIC_TURNSTILE_SITE_KEY`); the secret never reaches the browser.
 *
 * When no site key is configured the component renders nothing and the form
 * submits without a token — the server then runs honeypot + rate limit only
 * (see lib/turnstile.ts). That is the pre-launch state, not an error.
 */

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          callback: (token: string) => void;
          "expired-callback"?: () => void;
          "error-callback"?: () => void;
          theme?: "light" | "dark" | "auto";
          size?: "normal" | "compact" | "flexible";
          appearance?: "always" | "execute" | "interaction-only";
        },
      ) => string;
      reset: (widgetId?: string) => void;
      remove: (widgetId: string) => void;
    };
    __turnstileReady?: Array<() => void>;
  }
}

const SCRIPT_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

export const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";

function loadScript(onReady: () => void): void {
  if (window.turnstile) {
    onReady();
    return;
  }
  window.__turnstileReady = window.__turnstileReady ?? [];
  window.__turnstileReady.push(onReady);
  if (document.querySelector(`script[src="${SCRIPT_SRC}"]`)) return;
  const script = document.createElement("script");
  script.src = SCRIPT_SRC;
  script.async = true;
  script.defer = true;
  script.onload = () => {
    const waiting = window.__turnstileReady ?? [];
    window.__turnstileReady = [];
    waiting.forEach((fn) => fn());
  };
  document.head.appendChild(script);
}

export function Turnstile({
  onToken,
  resetSignal = 0,
}: {
  onToken: (token: string | null) => void;
  /** Bump to force a fresh challenge (after a failed submit). */
  resetSignal?: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);
  const onTokenRef = useRef(onToken);
  onTokenRef.current = onToken;

  useEffect(() => {
    if (!TURNSTILE_SITE_KEY || !containerRef.current) return;
    let cancelled = false;
    loadScript(() => {
      if (cancelled || !containerRef.current || !window.turnstile || widgetIdRef.current) return;
      widgetIdRef.current = window.turnstile.render(containerRef.current, {
        sitekey: TURNSTILE_SITE_KEY,
        theme: "light",
        size: "flexible",
        callback: (token) => onTokenRef.current(token),
        "expired-callback": () => onTokenRef.current(null),
        "error-callback": () => onTokenRef.current(null),
      });
    });
    return () => {
      cancelled = true;
      if (widgetIdRef.current && window.turnstile) {
        try {
          window.turnstile.remove(widgetIdRef.current);
        } catch {
          // already gone
        }
        widgetIdRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (resetSignal > 0 && widgetIdRef.current && window.turnstile) {
      onTokenRef.current(null);
      window.turnstile.reset(widgetIdRef.current);
    }
  }, [resetSignal]);

  if (!TURNSTILE_SITE_KEY) return null;
  return <div ref={containerRef} className="min-h-[65px]" />;
}
