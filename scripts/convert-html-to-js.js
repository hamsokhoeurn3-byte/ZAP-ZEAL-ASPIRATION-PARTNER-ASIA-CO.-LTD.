const fs = require("node:fs");
const path = require("node:path");

const contentDir = path.join(__dirname, "..", "content", "pages");
const outDir = path.join(__dirname, "..", "lib", "content");

fs.mkdirSync(outDir, { recursive: true });

const files = fs.readdirSync(contentDir).filter(f => f.endsWith(".html"));

for (const file of files) {
  const filePath = path.join(contentDir, file);
  const html = fs.readFileSync(filePath, "utf8");
  const jsFileName = file.replace(/\.html$/, ".js");
  const jsFilePath = path.join(outDir, jsFileName);

  // Escape the HTML for use in a template literal
  const escapedHtml = html.replace(/`/g, "\\`").replace(/\$\{/g, "\\${");

  fs.writeFileSync(
    jsFilePath,
    `export default \`${escapedHtml}\`;\n`
  );

  console.log(`Converted: ${file} -> lib/content/${jsFileName}`);
}

console.log(`\nDone: ${files.length} files converted to lib/content/`);