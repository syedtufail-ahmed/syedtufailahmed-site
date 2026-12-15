import fs from "fs";
import path from "path";
import { fileURLToPath, pathToFileURL } from "url";
import { createRequire } from "module";
import { createServer } from "vite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const routes = [
  { path: "/", file: "index.html" },
  { path: "/about", file: "about/index.html" },
  { path: "/writing", file: "writing/index.html" },
  { path: "/book", file: "book/index.html" },
  { path: "/speaking", file: "speaking/index.html" },
  { path: "/work-with-me", file: "work-with-me/index.html" },
  { path: "/media-kit", file: "media-kit/index.html" },
  { path: "/executive-credentials", file: "executive-credentials/index.html" },
  { path: "/responsible-ai-saudi-arabia", file: "responsible-ai-saudi-arabia/index.html" },
  { path: "/governance-by-design", file: "governance-by-design/index.html" },
  { path: "/cognitive-friction-ai-oversight", file: "cognitive-friction-ai-oversight/index.html" },
  { path: "/human-in-the-loop-ai", file: "human-in-the-loop-ai/index.html" },
  { path: "/ai-policy-saudi-arabia", file: "ai-policy-saudi-arabia/index.html" },
  { path: "/ai-governance-and-ethics", file: "ai-governance-and-ethics/index.html" },
  { path: "/writing/human-in-the-loop-ai-governance", file: "writing/human-in-the-loop-ai-governance/index.html" },
  { path: "/writing/cultural-accountability-ai-governance", file: "writing/cultural-accountability-ai-governance/index.html" },
  { path: "/writing/human-in-the-loop", file: "writing/human-in-the-loop/index.html" },
  { path: "/ar", file: "ar/index.html" },
  { path: "/ar/about", file: "ar/about/index.html" },
  { path: "/ar/speaking", file: "ar/speaking/index.html" },
  { path: "/ar/work-with-me", file: "ar/work-with-me/index.html" },
  { path: "/ar/media-kit", file: "ar/media-kit/index.html" },
  { path: "/ar/book", file: "ar/book/index.html" },
  { path: "/ar/credentials", file: "ar/credentials/index.html" },
  { path: "/ar/governance-by-design", file: "ar/governance-by-design/index.html" },
  { path: "/ar/cognitive-friction-ai-oversight", file: "ar/cognitive-friction-ai-oversight/index.html" },
  { path: "/ar/human-in-the-loop-ai", file: "ar/human-in-the-loop-ai/index.html" },
  { path: "/ar/responsible-ai-saudi-arabia", file: "ar/responsible-ai-saudi-arabia/index.html" },
  { path: "/ar/ai-policy-saudi-arabia", file: "ar/ai-policy-saudi-arabia/index.html" },
  { path: "/ar/ai-governance-and-ethics", file: "ar/ai-governance-and-ethics/index.html" },
];

async function prerender() {
  const distDir = path.resolve(__dirname, "dist");
  const template = fs.readFileSync(path.resolve(distDir, "index.html"), "utf-8");

  // Use Vite's SSR load which handles CJS/ESM interop correctly
  const vite = await createServer({
    server: { middlewareMode: true },
    appType: "custom",
    ssr: { noExternal: ["react-helmet-async"] },
  });

  const { render } = await vite.ssrLoadModule("/src/entry-server.jsx");

  for (const route of routes) {
    try {
      const { html, helmet } = render(route.path);

      const titleTag = helmet?.title?.toString() || "";
      const metaTags = helmet?.meta?.toString() || "";
      const linkTags = helmet?.link?.toString() || "";
      const scriptTags = helmet?.script?.toString() || "";
      const helmetHead = `${titleTag}${metaTags}${linkTags}${scriptTags}`;

      // Pages set <html lang dir> through Helmet; carry it into the static file (Arabic pages are rtl).
      const htmlAttrs = helmet?.htmlAttributes?.toString() || "";

      let finalHtml = template
        .replace("<!--helmet-meta-->", helmetHead)
        .replace('<div id="root"></div>', `<div id="root">${html}</div>`);

      if (htmlAttrs) {
        finalHtml = finalHtml.replace(/<html[^>]*>/, `<html ${htmlAttrs}>`);
      }

      if (titleTag) {
        // The page supplies its own title, description, canonical, Open Graph and Twitter tags,
        // so drop the home-page fallback block. Otherwise every page would carry two canonicals.
        finalHtml = finalHtml.replace(
          /<!--fallback-seo-start-->[\s\S]*?<!--fallback-seo-end-->/,
          ""
        );
      }

      const outPath = path.resolve(distDir, route.file);
      fs.mkdirSync(path.dirname(outPath), { recursive: true });
      fs.writeFileSync(outPath, finalHtml);
      console.log(`✓ Prerendered: ${route.path}`);
    } catch (err) {
      console.error(`✗ Failed: ${route.path}`, err.message);
    }
  }

  await vite.close();
  console.log("Prerender complete.");
}

prerender().catch((err) => {
  console.error("Prerender failed:", err);
  process.exit(1);
});
