import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "EVION Charging Private Limited",
    short_name: "EVION",
    description:
      "Fast EV charging network and turnkey EV charging station franchise partner across Kerala and India.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#00b4d8",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
      {
        src: "/images/evion-logo.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
