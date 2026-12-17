import fs from "node:fs";
import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

function detectOfficialLogo() {
  const candidates = ["univoc-logo.png", "univoc-logo.svg", "univoc-logo.webp"];
  for (const file of candidates) {
    if (fs.existsSync(path.resolve("public/images", file))) {
      return `/images/${file}`;
    }
  }
  return "";
}

export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: {
    __OFFICIAL_LOGO_SRC__: JSON.stringify(detectOfficialLogo()),
  },
});
