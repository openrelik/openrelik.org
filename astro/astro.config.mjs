// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

const googleAnalyticsId = "G-SCW4HC2P0N";

// https://astro.build/config
export default defineConfig({
  site: "https://openrelik.org",
  redirects: {
    "/docs/getting-started": "/docs/get-started/install/",
    "/docs/guides/upgrade": "/docs/operate/upgrade/",
    "/docs/guides/nginx": "/docs/operate/nginx/",
    "/docs/guides/tailscale": "/docs/operate/tailscale/",
    "/docs/guides/google-oauth": "/docs/operate/google-oauth/",
    "/docs/guides/opentelemetry": "/docs/operate/opentelemetry/",
    "/docs/reference/versioning": "/docs/concepts/versioning/",
    "/docs/reference/openrelik": "/docs/concepts/architecture/",
  },
  integrations: [
    starlight({
      title: "OpenRelik",
      logo: {
        src: "./src/assets/logo.png",
        alt: "OpenRelik Logo",
      },
      editLink: {
        baseUrl: "https://github.com/openrelik/openrelik.org/edit/main/astro/",
      },
      sidebar: [
        {
          label: "Get Started",
          items: [
            { label: "Overview", slug: "docs" },
            { label: "Install", slug: "docs/get-started/install" },
            { label: "Quickstart", slug: "docs/get-started/quickstart" },
          ],
        },
        {
          label: "Concepts",
          items: [
            { label: "Architecture", slug: "docs/concepts/architecture" },
            { label: "Workflows and Lineage", slug: "docs/concepts/workflows" },
            { label: "Versioning", slug: "docs/concepts/versioning" },
          ],
        },
        {
          label: "Using OpenRelik",
          items: [
            { label: "CLI", slug: "docs/guides/cli" },
            { label: "AI Agents and SKILL.md", slug: "docs/guides/agents" },
            { label: "Adding Workers", slug: "docs/guides/workers" },
          ],
        },
        {
          label: "Deployment and Operations",
          items: [
            { label: "Upgrade", slug: "docs/operate/upgrade" },
            { label: "Reverse Proxy (Nginx)", slug: "docs/operate/nginx" },
            { label: "Tailscale", slug: "docs/operate/tailscale" },
            { label: "Google OAuth", slug: "docs/operate/google-oauth" },
            { label: "OpenTelemetry", slug: "docs/operate/opentelemetry" },
          ],
        },
        {
          label: "Reference",
          items: [
            { label: "Configuration", slug: "docs/reference/configuration" },
            { label: "REST API", slug: "docs/reference/api" },
            { label: "Build a Worker", slug: "docs/reference/worker-sdk" },
          ],
        },
      ],
      components: {
        Header: "./src/components/Header.astro",
        MobileMenuFooter: "./src/components/MobileMenuFooter.astro",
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
