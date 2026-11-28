import fs from "node:fs";
import path from "node:path";
import Effects from "./Effects";

export default function Page({ locale, slug }) {
  const html = fs.readFileSync(path.join(process.cwd(), "content", "pages", `${slug}.${locale}.html`), "utf8");
  return (
    <main>
      <div dangerouslySetInnerHTML={{ __html: html }} />
      <Effects locale={locale} slug={slug} />
    </main>
  );
}
