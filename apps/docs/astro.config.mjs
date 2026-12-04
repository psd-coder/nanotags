// @ts-check
import { defineConfig } from "astro/config";
import docsTheme from "astro-pigment";
import umami from "@yeskunall/astro-umami";

const nanoTagsRoot = new URL("../../packages/nanotags", import.meta.url).pathname;
const DOMAIN = "nanotags.psdcoder.dev";

// https://astro.build/config
export default defineConfig({
  site: `https://${DOMAIN}`,
  integrations: [
    docsTheme({
      project: {
        name: "nanotags",
        description:
          "Tiny Web Components wrapper powered by Nano Stores reactivity. No Shadow DOM, typed builder API, reactive props and refs",
        license: {
          name: "MIT",
          url: "https://github.com/psd-coder/nanotags/blob/main/LICENSE",
        },
        github: { user: "psd-coder", repository: "nanotags" },
      },
      agentSkills: {
        directory: "../../packages/nanotags/skills",
        plugin: { name: "nanotags", marketplace: "nanotags" },
      },
      author: { name: "Pavel Grinchenko", url: "https://x.com/psd_coder" },
      credits: [{ name: "Evil Martians", url: "https://evilmartians.com/" }],
      logo: "./src/assets/logo.svg",
      meta: {
        icon: "./src/assets/favicon.svg",
        og: {
          image: {
            logo: "./src/assets/og-logo.svg",
          },
        },
      },
      theme: {
        hue: 135,
        customCss: ["./src/assets/custom.css"],
      },
      docs: {
        navLinks: [
          { href: "/", label: "Getting Started" },
          { href: "/api", label: "API" },
          { href: "/cookbook", label: "Cookbook" },
          { href: "/examples", label: "Examples" },
        ],
        extraEntries: "./src/extra-entries.ts",
      },
    }),
    umami({
      id: "251f0b49-dd4b-4501-8c15-da661cebbbc5",
      endpointUrl: "https://t.psdcoder.dev",
      trackerScriptName: "p.js",
      domains: [DOMAIN],
    }),
  ],
  vite: {
    optimizeDeps: {
      entries: ["!src/content/examples/**"],
    },
    plugins: [
      {
        name: "nanotags-source",
        enforce: "pre",
        resolveId(id) {
          if (id === "nanotags") return `${nanoTagsRoot}/src/index.ts`;
          if (id.startsWith("nanotags/"))
            return `${nanoTagsRoot}/src/${id.slice("nanotags/".length)}.ts`;
          if (id.startsWith("nanotags:dist/"))
            return `${nanoTagsRoot}/dist/${id.slice("nanotags:dist/".length)}`;
        },
      },
    ],
  },
});
