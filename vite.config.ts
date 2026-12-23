import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { site } from "./src/data/siteConfig";

// index.html ke %TOKENS% config se bharte hain
const seo = () => ({
  name: "seo-from-config",
  transformIndexHtml(html: string) {
    const schema = JSON.stringify({ "@context": "https://schema.org", "@type": "Restaurant", name: site.name,
      servesCuisine: site.cuisines, address: { "@type": "PostalAddress", streetAddress: site.address, addressLocality: site.city } })
      .replace(/</g, "\\u003c");
    return html.replace(/%TITLE%/g, `${site.name} | ${site.city}`)
      .replace(/%DESC%/g, site.description).replace("%SCHEMA%", () => schema);
  },
});
export default defineConfig({ plugins: [react(), seo()] });
