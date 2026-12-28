import fs from "node:fs";
import { paths, render } from "./dist-ssr/entry-server.js";

const template = fs.readFileSync("dist/index.html", "utf-8");

function makePage(path) {
  const content = `<div id="root">${render(path)}</div>`;
  return template.replace('<div id="root"></div>', () => content);
}

for (const path of paths) {
  fs.mkdirSync(`dist${path}`, { recursive: true });
  fs.writeFileSync(`dist${path}index.html`, makePage(path));
  console.log("Created", path);
}

fs.writeFileSync("dist/404.html", makePage("/not-found/"));