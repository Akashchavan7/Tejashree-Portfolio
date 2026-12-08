"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/** The actions that count: someone emails, calls, or takes the resume. */
function eventFor(href: string): string | null {
  if (href.startsWith("mailto:")) return "contact_email";
  if (href.startsWith("tel:")) return "contact_call";
  if (href.toLowerCase().endsWith(".pdf")) return "resume_download";
  return null;
}

/**
 * Reports contact and resume clicks as events. Only the event name is sent:
 * never the address or number that was clicked.
 */
export function TrackClicks({ conversion }: { conversion?: string }) {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
      const name = link ? eventFor(link.getAttribute("href") ?? "") : null;
      if (!name || !window.gtag) return;
      window.gtag("event", name);
      if (conversion) window.gtag("event", "conversion", { send_to: conversion });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [conversion]);

  return null;
}
