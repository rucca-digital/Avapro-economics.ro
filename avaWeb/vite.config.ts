import path from "path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  base: '/',
  // gsap ships ES modules without "type": "module": bundle it for the Node pre-render.
  ssr: { noExternal: ["gsap", "lenis"] },
  build: isSsrBuild ? { outDir: "dist-ssr", emptyOutDir: true } : {
    rollupOptions: {
      // Pages: home (/), team, contact, terms, privacy, cookies, previous site (/old.html).
      input: {
        main: path.resolve(__dirname, "index.html"),
        team: path.resolve(__dirname, "team/index.html"),
        contact: path.resolve(__dirname, "contact/index.html"),
        terms: path.resolve(__dirname, "terms/index.html"),
        privacy: path.resolve(__dirname, "privacy/index.html"),
        cookies: path.resolve(__dirname, "cookies/index.html"),
        old: path.resolve(__dirname, "old.html"),
      },
    },
  },
}))
