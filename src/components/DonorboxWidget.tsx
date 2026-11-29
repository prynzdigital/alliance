"use client";

import { useEffect, useRef } from "react";

const SCRIPT_SRC = "https://donorbox.org/widgets.js";
const DEFAULT_CAMPAIGN = "mardi-gras-2027-sponsorships";

// Donorbox's newer web-component form (<dbox-widget>), used for campaigns that
// were set up with it (the Mardi Gras page). The widget is created after the
// page loads, not server-rendered, because Donorbox's script rewrites it and
// that would clash with React's hydration. Only a plain campaign name is
// accepted, so an admin edit can't inject anything else.
export function DonorboxWidget({ campaign }: { campaign?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const safeCampaign = campaign && /^[a-z0-9-]+$/.test(campaign) ? campaign : DEFAULT_CAMPAIGN;

  useEffect(() => {
    const host = ref.current;
    if (!host) return;

    if (!document.querySelector(`script[src="${SCRIPT_SRC}"]`)) {
      const script = document.createElement("script");
      script.type = "module";
      script.src = SCRIPT_SRC;
      script.async = true;
      document.head.appendChild(script);
    }

    const widget = document.createElement("dbox-widget");
    widget.setAttribute("campaign", safeCampaign);
    widget.setAttribute("type", "donation_form");
    widget.setAttribute("enable-auto-scroll", "true");
    host.replaceChildren(widget);
    return () => host.replaceChildren();
  }, [safeCampaign]);

  return (
    <div ref={ref} className="min-h-[600px] w-full">
      <p className="p-6 text-center text-sm text-text-muted">Loading the donation form…</p>
    </div>
  );
}
