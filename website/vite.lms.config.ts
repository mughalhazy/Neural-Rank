import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { defineConfig, type Plugin } from "vite";

const lmsHtmlPath = fileURLToPath(new URL("./lms-admin.html", import.meta.url));

function lmsEntry(): Plugin {
  return {
    name: "lms-admin-entry",
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const path = req.url?.split("?")[0];
        const fileName = path?.split("/").pop();
        const isLmsRoute =
          path === "/" ||
          path === "/lms-admin" ||
          path === "/lms-admin/" ||
          path === "/lms-admin.html" ||
          Boolean(path?.startsWith("/lms-admin/") && !fileName?.includes("."));

        if (!isLmsRoute) {
          next();
          return;
        }

        const html = await readFile(lmsHtmlPath, "utf8");
        const transformedHtml = await server.transformIndexHtml(req.url, html);

        res.statusCode = 200;
        res.setHeader("Content-Type", "text/html");
        res.end(transformedHtml);
      });
    },
  };
}

export default defineConfig({
  plugins: [lmsEntry()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});
