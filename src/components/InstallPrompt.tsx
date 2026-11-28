"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

// Mobile-only bar at the bottom of the screen inviting visitors to install the
// site as an app (see src/app/manifest.ts).
// - Android/Chrome fire `beforeinstallprompt`: the Install button opens the
//   browser's real install dialog.
// - iPhone/iPad have no install API, so the bar explains Share → Add to Home
//   Screen instead.
// It never shows inside the installed app, and once dismissed it stays away
// for 30 days (remembered in this browser only).

type InstallEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

const DISMISS_KEY = "soc-install-dismissed-at";
const SNOOZE_MS = 30 * 24 * 60 * 60 * 1000;
const SHOW_AFTER_MS = 4000;

function recentlyDismissed() {
  try {
    const at = Number(localStorage.getItem(DISMISS_KEY));
    return Number.isFinite(at) && Date.now() - at < SNOOZE_MS;
  } catch {
    return false;
  }
}

function isInstalled() {
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

function isIos() {
  const ua = navigator.userAgent;
  // iPadOS reports itself as a Mac; touch support gives it away.
  return /iphone|ipad|ipod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
}

function ShareIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden {...props}>
      <path d="M12 3v12M7.5 7.5 12 3l4.5 4.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8 10H6a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-9a1 1 0 0 0-1-1h-2" strokeLinecap="round" />
    </svg>
  );
}

export function InstallPrompt() {
  const [mode, setMode] = useState<"android" | "ios" | null>(null);
  const [visible, setVisible] = useState(false);
  const [installEvent, setInstallEvent] = useState<InstallEvent | null>(null);

  useEffect(() => {
    if (isInstalled() || recentlyDismissed()) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const showSoon = (m: "android" | "ios") => {
      setMode(m);
      timer = setTimeout(() => setVisible(true), SHOW_AFTER_MS);
    };

    const onBeforeInstall = (e: Event) => {
      e.preventDefault(); // keep Chrome's mini-bar away; ours replaces it
      setInstallEvent(e as InstallEvent);
      showSoon("android");
    };
    const onInstalled = () => setVisible(false);

    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    window.addEventListener("appinstalled", onInstalled);
    if (isIos()) showSoon("ios");

    return () => {
      clearTimeout(timer);
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  function dismiss() {
    setVisible(false);
    try {
      localStorage.setItem(DISMISS_KEY, String(Date.now()));
    } catch {
      // storage blocked: it just shows again next visit
    }
  }

  async function install() {
    if (!installEvent) return;
    await installEvent.prompt();
    const { outcome } = await installEvent.userChoice;
    setInstallEvent(null);
    if (outcome === "accepted") setVisible(false);
    else dismiss();
  }

  if (!mode) return null;

  return (
    <div
      role="region"
      aria-label="Install the SOC Alliance app"
      aria-hidden={!visible}
      className={`fixed inset-x-0 bottom-0 z-40 px-3 pt-3 transition-transform duration-500 ease-out motion-reduce:transition-none md:hidden ${
        visible ? "translate-y-0" : "pointer-events-none translate-y-[120%]"
      }`}
      style={{ paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}
    >
      <div className="flex items-center gap-3 rounded-2xl bg-text p-3 pr-2 text-white shadow-2xl shadow-black/40 ring-1 ring-white/10">
        <Image
          src="/icons/icon-192.png"
          alt=""
          width={48}
          height={48}
          className="h-12 w-12 shrink-0 rounded-xl ring-1 ring-white/15"
        />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold leading-tight">Get the SOC Alliance app</p>
          {mode === "android" ? (
            <p className="mt-0.5 text-xs leading-snug text-white/75">Add it to your home screen for quick access.</p>
          ) : (
            <p className="mt-0.5 text-xs leading-snug text-white/75">
              Tap <ShareIcon className="inline h-4 w-4 -translate-y-px align-middle text-secondary" />
              <span className="sr-only">the Share button</span> then{" "}
              <strong className="font-semibold text-white">Add to Home Screen</strong>.
            </p>
          )}
        </div>
        {mode === "android" && (
          <button
            type="button"
            onClick={install}
            tabIndex={visible ? 0 : -1}
            className="shrink-0 rounded-full bg-secondary px-4 py-2 text-sm font-bold text-text transition hover:bg-secondary-dark"
          >
            Install
          </button>
        )}
        <button
          type="button"
          onClick={dismiss}
          tabIndex={visible ? 0 : -1}
          aria-label="Dismiss"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white/70 transition hover:bg-white/10 hover:text-white"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
            <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </div>
  );
}
