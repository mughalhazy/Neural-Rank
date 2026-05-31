import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { defineConfig, type Plugin } from "vite";

const grokHtmlPath = fileURLToPath(new URL("./grok.html", import.meta.url));
const grok2HtmlPath = fileURLToPath(new URL("./grok2.html", import.meta.url));

function grokRootEntry(): Plugin {
  return {
    name: "grok-root-entry",
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const path = req.url?.split("?")[0];
        const fileName = path?.split("/").pop();
        const isGrok2Route =
          path === "/grok2" ||
          path === "/grok2/" ||
          path === "/grok2.html" ||
          Boolean(path?.startsWith("/grok2/") && !fileName?.includes("."));
        const htmlPath =
          isGrok2Route
            ? grok2HtmlPath
            : path === "/" || path === "/index.html"
              ? grokHtmlPath
              : null;

        if (!htmlPath) {
          next();
          return;
        }

        const html = await readFile(htmlPath, "utf8");
        const transformedHtml = await server.transformIndexHtml(
          req.url,
          html,
        );

        res.statusCode = 200;
        res.setHeader("Content-Type", "text/html");
        res.end(transformedHtml);
      });
    },
  };
}

export default defineConfig({
  plugins: [grokRootEntry()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});
