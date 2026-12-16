import tailwindcss from "@tailwindcss/vite";
import { env } from "node:process";
import products from "./data/products";

export default defineNuxtConfig({
  css: ["~/assets/css/tailwind.css"],
  app: {
    head: {
      title: "Graiguenamanagh | Village of the Monks",
      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { name: "theme-color", content: "#7F54B2" },
        {
          key: "description",
          name: "description",
          content: "Website about Graignamanagh and the surrounding areas in County Kilkenny."
        },
        { key: "og:title", property: "og:title", content: "Graiguenamanagh | Village of the Monks" },
        { key: "og:site_name", property: "og:site_name", content: "Village of the Monks" },
        { key: "og:type", property: "og:type", content: "website" },
        { key: "og:image", property: "og:image", content: "https://res.cloudinary.com/odriscolls/image/upload/q_auto,f_auto/v1584304561/main-header-medium.jpg" },
        { key: "og:description", property: "og:description", content: "Graiguenamanagh or Graignamanagh is a town in Kilkenny. Considered to be one of the most beautiful areas in the southeast of Ireland." },
        { key: "twitter:card", name: "twitter:card", content: "summary_large_image" },
        { key: "twitter:title", name: "twitter:title", content: "Graiguenamanagh | Village of the Monks" },
        { key: "twitter:description", name: "twitter:description", content: "Graiguenamanagh or Graignamanagh is a town in Kilkenny. Considered to be one of the most beautiful areas in the southeast of Ireland." },
        { name: "twitter:creator", content: "@scottyzen" },
        { key: "twitter:image", name: "twitter:image", content: "https://res.cloudinary.com/odriscolls/image/upload/q_auto,f_auto/v1584304561/main-header-medium.jpg" }
      ],
      link: [
        { rel: "icon", type: "image/x-icon", href: env.NODE_ENV !== "production" ? "/favicon-dev.ico" : "/favicon.ico" },
        { rel: "manifest", href: "/manifest.webmanifest" }
      ]
    },
    pageTransition: {
      name: "fade",
      mode: "out-in"
    }
  },
  dir: {
    public: "static"
  },
  vite: {
    plugins: [tailwindcss()]
  },
  modules: [
    "@vite-pwa/nuxt",
    "@nuxtjs/sitemap"
  ],
  pwa: {
    registerType: "autoUpdate",
    manifest: {
      name: "Village of the Monks",
      short_name: "Village of the Monks",
      description: "Explore Graignamanagh and the surrounding areas in County Kilkenny.",
      theme_color: "#7F54B2",
      icons: [
        { src: "/icon.png", sizes: "1024x1024", type: "image/png" }
      ]
    }
  },
  site: {
    url: "https://villageofthemonks.com",
    name: "Village of the Monks",
    trailingSlash: true
  },
  sitemap: {
    zeroRuntime: true,
    urls: products.map((product) => `/product/${product.uid}`),
    exclude: ["/ask-graig/thanks", "/design-system"]
  },
  nitro: {
    preset: "static",
    prerender: {
      routes: [
        ...products.map((product) => `/product/${product.uid}`),
        "/sitemap.xml"
      ]
    }
  }
});
