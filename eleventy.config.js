import { readFileSync } from "node:fs";
import { join } from "node:path";

function extractLightDarkTokens(css) {
  const tokens = {};
  const re = /--([a-z-]+):\s*light-dark\(/g;
  let match;
  while ((match = re.exec(css)) !== null) {
    const name = match[1];
    let i = re.lastIndex;
    let depth = 1;
    let comma = -1;
    for (; i < css.length && depth > 0; i++) {
      if (css[i] === "(") depth++;
      else if (css[i] === ")") depth--;
      else if (css[i] === "," && depth === 1 && comma === -1) comma = i;
    }
    if (depth === 0 && comma !== -1) {
      tokens[name] = {
        light: css.slice(re.lastIndex, comma).trim(),
        dark: css.slice(comma + 1, i - 1).trim(),
      };
    }
  }
  return tokens;
}

export default function (eleventyConfig) {
  eleventyConfig.on("eleventy.after", async () => {
    const { default: Color } = await import("colorjs.io");
    const css = readFileSync(join(import.meta.dirname, "src", "_includes", "site.css"), "utf8");
    const tokens = extractLightDarkTokens(css);

    const checks = [
      ["ink on paper", "ink", "paper", 4.5, 60],
      ["muted on paper", "muted", "paper", 4.5, 45],
      ["blue on paper", "blue", "paper", 4.5, 45],
      ["button text on blue", { light: "white", dark: "paper" }, "blue", 4.5, 45],
    ];

    const failures = [];
    for (const mode of ["light", "dark"]) {
      for (const [label, fgSpec, bgKey, minWcag, minApca] of checks) {
        const fgVal =
          typeof fgSpec === "string"
            ? tokens[fgSpec][mode]
            : fgSpec[mode] === "paper"
              ? tokens.paper[mode]
              : fgSpec[mode];
        const bgVal = tokens[bgKey][mode];

        const fg = new Color(fgVal);
        const bg = new Color(bgVal);
        const wcag = fg.contrast(bg, "WCAG21");
        const apca = Math.abs(fg.contrast(bg, "APCA"));

        if (wcag < minWcag || apca < minApca) {
          failures.push(
            `[${mode}] ${label}: WCAG=${wcag.toFixed(2)} (min ${minWcag}), APCA=|${apca.toFixed(1)}| (min ${minApca})`
          );
        }
      }
    }

    if (failures.length > 0) {
      throw new Error(`Contrast check failed:\n  ${failures.join("\n  ")}`);
    }
  });
};
