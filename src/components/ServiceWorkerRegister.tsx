"use client";

import { useEffect } from "react";

// Registers public/sw.js, which makes the site installable as an app and shows
// a branded page when offline. Skipped in development so local changes are
// never masked by a service worker.
export function ServiceWorkerRegister() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch((err) => {
      console.error("Service worker registration failed:", err);
    });
  }, []);
  return null;
}
