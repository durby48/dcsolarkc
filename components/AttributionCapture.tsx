"use client";

import { useEffect } from "react";

import { captureAttribution } from "@/lib/attribution";

// Mounted once in the root layout: records where this visit came from in a
// first-party cookie so the quote form can send it with the request. See
// lib/attribution.ts. Renders nothing and loads nothing from third parties.
export function AttributionCapture() {
  useEffect(() => {
    captureAttribution();
  }, []);
  return null;
}
