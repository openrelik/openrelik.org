// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

const googleAnalyticsId = "G-SCW4HC2P0N";

// https://astro.build/config
export default defineConfig({
  site: "https://openrelik.org",
  integrations: [
    starlight({
      title: "OpenRelik",
      logo: {
        src: "./src/assets/logo.png",
        alt: "OpenRelik Logo",
      },
      sidebar: [
        {
          label: "Get Started",
          items: [
            { label: "Overview", slug: "docs" },
            { label: "Installation", slug: "docs/get-started/install" },
          ],
        },
        {
          label: "Guides",
          items: [{ autogenerate: { directory: "docs/guides" } }],
        },
        {
          label: "Reference",
          items: [{ autogenerate: { directory: "docs/reference" } }],
        },
      ],
      components: {
        Header: "./src/components/Header.astro",
      },
      customCss: [
        "@fontsource/ibm-plex-sans/400.css",
        "@fontsource/ibm-plex-sans/500.css",
        "@fontsource/ibm-plex-sans/600.css",
        "@fontsource/ibm-plex-mono/400.css",
        "@fontsource/ibm-plex-mono/500.css",
        "./src/styles/custom.css",
      ],
      head: [
        {
          tag: "script",
          attrs: {
            src: `https://www.googletagmanager.com/gtag/js?id=${googleAnalyticsId}`,
          },
        },
        {
          tag: "script",
          content: `
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());

          gtag('config', '${googleAnalyticsId}');
          `,
        },
      ],
    }),
  ],
});
