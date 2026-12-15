// Bundles the app (React + CSS) into one self-contained dist/index.html. Run: npm run build
import { build } from "esbuild";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
const r = await build({ entryPoints: ["src/main.jsx"], bundle: true, minify: true, write: false, outdir: "dist",
  jsx: "automatic", loader: { ".js": "jsx" }, define: { "process.env.NODE_ENV": '"production"' }, legalComments: "none" });
const js = r.outputFiles.find((f) => f.path.endsWith(".js")).text.replace(/<\/script/gi, "<\\/script");
const css = r.outputFiles.find((f) => f.path.endsWith(".css")).text;
const page = readFileSync("index.html", "utf8").replace("<!--STYLES-->", () => `<style>${css}</style>`).replace("<!--SCRIPT-->", () => `<script>${js}</script>`);
mkdirSync("dist", { recursive: true }); writeFileSync("dist/index.html", page);
console.log("dist/index.html", (page.length / 1024).toFixed(0) + " KB");
