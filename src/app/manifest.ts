import type { MetadataRoute } from "next";

// Web app manifest: lets visitors install the site to their phone's home
// screen or their computer like an app (served at /manifest.webmanifest).
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "SOC Alliance — Strengthening Our Community Alliance",
    short_name: "SOC Alliance",
    description:
      "Scholarship, economic development, community, and health programs for Chicago's South Side.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#ffffff",
    theme_color: "#081c2e",
    categories: ["education", "lifestyle", "social"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/maskable-192.png", sizes: "192x192", type: "image/png", purpose: "maskable" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    // Long-press (Android) / right-click (desktop) the app icon for these.
    shortcuts: [
      { name: "Donate", url: "/donate", icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }] },
      { name: "News & Events", url: "/news-events", icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }] },
      { name: "Get Involved", url: "/get-involved", icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }] },
      { name: "Contact", url: "/contact", icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }] },
    ],
  };
}
