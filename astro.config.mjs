import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "astro/config";

// The build must open from a domain root, from a subfolder (/<repo>/) and from disk (file://),
// so every root-absolute asset address becomes relative after the build.
// An address may start with the repository name: /<repo>/_astro/.
const assets = /(?<=^|["'(,\s=])(?:\/[\w.-]+)?\/_astro\//g;
const relativeAssets = {
  name: "relative-assets",
  hooks: {
    "astro:build:done": ({ dir }) => {
      const root = fileURLToPath(dir);
      for (const entry of fs.readdirSync(root, { recursive: true })) {
        const file = path.join(root, String(entry));
        const up = path.relative(path.dirname(file), root).replaceAll("\\", "/") || ".";
        if (file.endsWith(".html")) {
          fs.writeFileSync(file, fs.readFileSync(file, "utf8").replace(assets, `${up}/_astro/`));
        } else if (file.endsWith(".css")) {
          fs.writeFileSync(file, fs.readFileSync(file, "utf8").replace(assets, `${up}/_astro/`));
        }
      }
      // Source originals that no page uses are not published.
      const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
      for (const name of fs.readdirSync(path.join(root, "_astro"))) {
        if (/\.(jpe?g|png)$/.test(name) && !html.includes(name)) fs.rmSync(path.join(root, "_astro", name));
      }
    },
  },
};

export default defineConfig({
  build: { inlineStylesheets: "always" },
  compressHTML: true,
  devToolbar: { enabled: false },
  integrations: [relativeAssets],
  vite: {
    build: {
      // Scripts go inside the page: external module scripts do not run from file://. Fonts and images stay files.
      assetsInlineLimit: (file) => /\.(m?js|ts)$/.test(file) || file.includes("astro_type_script"),
    },
  },
});
