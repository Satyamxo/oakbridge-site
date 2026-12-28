import { renderToString } from "react-dom/server";
import App from "./App.jsx";
import { categories } from "./criteria.js";

export const paths = ["/", "/lending-criteria/"];

for (const category of categories) {
  paths.push(`/lending-criteria/${category.slug}/`);
}

export function render(path) {
  return renderToString(<App path={path} />);
}