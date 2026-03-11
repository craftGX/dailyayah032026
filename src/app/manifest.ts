import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Daily Ayah – Verset du jour",
    short_name: "Ayah",
    description: "Verset du Coran quotidien + rappels islamiques",
    start_url: "/",
    display: "standalone",
    background_color: "#f0f3bd",
    theme_color: "#00a896",
    icons: [
      { src: "/icon-192x192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512x512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
