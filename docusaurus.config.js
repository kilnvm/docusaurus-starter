// @ts-check
/** @type {import('@docusaurus/types').Config} */
const config = {
  title: "KilnVM Docusaurus Starter",
  tagline: "Live Linux terminal sandboxes embedded inside Docusaurus docs",
  url: "https://kilnvm.dev",
  baseUrl: "/",
  onBrokenLinks: "throw",
  onBrokenMarkdownLinks: "warn",
  i18n: {
    defaultLocale: "en",
    locales: ["en"],
  },
  plugins: ["docusaurus-plugin-kilnvm"],
  presets: [
    [
      "classic",
      {
        docs: {
          routeBasePath: "/",
          sidebarPath: require.resolve("./sidebars.js"),
        },
        blog: false,
        theme: {
          customCss: require.resolve("./src/css/custom.css"),
        },
      },
    ],
  ],
};

module.exports = config;
