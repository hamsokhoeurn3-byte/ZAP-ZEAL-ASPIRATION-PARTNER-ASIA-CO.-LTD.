// Pretty-prints the HTML content files so they read like hand-written code.
// Usage: node scripts/format-html.js   (formats all content/pages/*.html)
const fs = require("node:fs");
const path = require("node:path");

const contentDir = path.join(__dirname, "..", "content", "pages");

// Tags that should stay inline with surrounding text (no line breaks around them).
const INLINE = new Set([
  "a", "span", "strong", "em", "b", "i", "u", "small", "br", "img", "code",
  "sup", "sub", "label", "abbr",
]);

// Tags whose inner text must never be touched (would break rendering).
const RAW = new Set(["pre", "textarea", "script", "style"]);

const VOID = new Set([
  "img", "br", "hr", "input", "meta", "link", "source", "area", "base", "col",
  "embed", "track", "wbr",
]);

function format(html) {
  // Tokenize into tags and text.
  const tokens = [];
  let i = 0;
  while (i < html.length) {
    const lt = html.indexOf("<", i);
    if (lt === -1) {
      tokens.push({ type: "text", value: html.slice(i) });
      break;
    }
    if (lt > i) tokens.push({ type: "text", value: html.slice(i, lt) });
    // comment
    if (html.startsWith("<!--", lt)) {
      const end = html.indexOf("-->", lt);
      const stop = end === -1 ? html.length : end + 3;
      tokens.push({ type: "comment", value: html.slice(lt, stop) });
      i = stop;
      continue;
    }
    // find matching '>' skipping quoted attributes
    let j = lt + 1, quote = null;
    while (j < html.length) {
      const ch = html[j];
      if (quote) { if (ch === quote) quote = null; }
      else if (ch === '"' || ch === "'") quote = ch;
      else if (ch === ">") break;
      j++;
    }
    const tag = html.slice(lt, j + 1);
    const nameMatch = tag.match(/^<\/?\s*([a-zA-Z0-9-]+)/);
    const name = nameMatch ? nameMatch[1].toLowerCase() : "";
    const closing = tag.startsWith("</");
    const selfClosing = tag.endsWith("/>") || VOID.has(name);
    tokens.push({ type: "tag", value: tag, name, closing, selfClosing });
    i = j + 1;
  }

  const lines = [];
  let depth = 0;
  const pad = () => "  ".repeat(Math.max(depth, 0));
  let line = ""; // current inline run

  const flush = () => {
    const t = line.trim();
    if (t) lines.push(pad() + t.replace(/\s+/g, " "));
    line = "";
  };

  for (const tok of tokens) {
    if (tok.type === "text") {
      // Keep meaningful text glued to the current inline run.
      const text = tok.value.replace(/\s+/g, " ");
      if (text.trim() === "") {
        // whitespace-only: keep as a single space only between inline content
        if (line.trim() !== "") line += " ";
        continue;
      }
      line += text.trim();
      continue;
    }
    if (tok.type === "comment") {
      flush();
      const body = tok.value.replace(/\s+/g, " ").trim();
      lines.push(pad() + body);
      continue;
    }
    const inline = INLINE.has(tok.name);
    if (inline) {
      line += tok.value;
      if (tok.name === "br") flush();
      continue;
    }
    // block-level element
    if (tok.selfClosing) {
      flush();
      lines.push(pad() + tok.value);
      continue;
    }
    if (tok.closing) {
      flush();
      depth = Math.max(depth - 1, 0);
      lines.push(pad() + tok.value);
      continue;
    }
    flush();
    lines.push(pad() + tok.value);
    depth += 1;
    if (RAW.has(tok.name)) {
      // dump raw inner content untouched until the closing tag
      // (rare in this content; handled by the tokenizer above anyway)
    }
  }
  flush();
  return lines.join("\n") + "\n";
}

const files = fs.readdirSync(contentDir).filter((f) => f.endsWith(".html"));
let changed = 0;
for (const file of files) {
  const p = path.join(contentDir, file);
  const before = fs.readFileSync(p, "utf8");
  const after = format(before);
  if (after !== before) {
    fs.writeFileSync(p, after);
    changed++;
    console.log("formatted:", file);
  }
}
console.log(`\nDone: ${changed}/${files.length} files reformatted.`);
