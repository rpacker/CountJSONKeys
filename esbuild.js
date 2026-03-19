const esbuild = require("esbuild");
const watch = process.argv.includes("--watch");
const minify = process.argv.includes("--minify");

const ctx = esbuild.buildSync({
  entryPoints: ["src/extension.ts"],
  bundle: true,
  outfile: "out/extension.js",
  external: ["vscode"],
  format: "cjs",
  platform: "node",
  sourcemap: true,
  minify,
});
