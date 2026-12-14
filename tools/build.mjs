import { build } from "esbuild";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
process.chdir(fileURLToPath(new URL("..", import.meta.url)));
const read = (path) => readFileSync(path, "utf8");
const base64 = (path) => readFileSync(path).toString("base64");
const js = await build({
  entryPoints: ["src/index.tsx"],
  write: false,
  bundle: true,
  minify: true,
  define: { "process.env.NODE_ENV": '"production"' },
  jsx: "automatic",
});
const css = read("src/globals.css").replaceAll(
  /url\(["']?\/(hindi-\w+\.woff)["']?\)/g,
  (_, x) => "url(data:font/woff;base64," + base64("assets/" + x) + ")",
);
const notices = ["react", "react-dom", "scheduler", "lucide-react"]
  .map((name) => name + "\n" + read("node_modules/" + name + "/LICENSE"))
  .concat(read("assets/font-license.txt"))
  .join("\n\n");
const code = js.outputFiles[0].text.replaceAll(/<\/script/gi, "<\\/script");
const html =
  '<!doctype html><html lang="hi" data-host="local"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#5340cd"><link rel="icon" href="data:image/svg+xml;base64,' +
  base64("assets/favicon.svg") +
  '"><title>RailPrep | RRB NTPC Graduate</title><style>' +
  css +
  '</style></head><body><div id="app"></div><script>' +
  code +
  "</script><!--" +
  notices.replaceAll("--", "—") +
  "--></body></html>";
if ((css.match(/data:font\/woff/g) || []).length !== 2)
  throw Error("Expected both embedded Hindi fonts");
writeFileSync("RailPrep.html", html);
mkdirSync("dist", { recursive: true });
const app = html.replace('data-host="local"', 'data-host="google"');
const lines = app.match(/[\s\S]{1,3800}/gu).map((x) => JSON.stringify(x));
const file =
  read("adapters/apps-script/Server.gs") +
  "\nfunction dashboardHtml_(){\n  return [\n" +
  lines.join(",\n") +
  '\n  ].join("");\n}\n';
writeFileSync("dist/RailPrep.gs", file);
console.log("Built RailPrep.html and dist/RailPrep.gs");
