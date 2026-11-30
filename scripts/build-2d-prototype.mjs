import { readFileSync, writeFileSync } from "node:fs";

const root = "C:/Users/USER/Documents/st/";
const template = readFileSync(root + "design/source/prototype-2d.template.html", "utf8");
const json = (name) => readFileSync(root + "public/data/" + name, "utf8").trim().replace(/</g, "\\u003c");

const values = {
  __STORY__: json("story.json"),
  __CHARACTERS__: json("characters-2d.json"),
  __ENDINGS__: json("endings.json"),
  __CHECKS__: json("checks.json"),
  __UI__: json("ui.json"),
};

let output = template;
for (const [key, value] of Object.entries(values)) {
  if (!output.includes(key)) throw new Error(`Placeholder not found: ${key}`);
  output = output.split(key).join(value);
}

writeFileSync(root + "prototype-2d.html", output);
console.log("prototype-2d.html:", output.length, "bytes");
