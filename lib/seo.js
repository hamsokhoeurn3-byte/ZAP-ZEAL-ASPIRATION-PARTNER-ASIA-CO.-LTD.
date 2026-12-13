const decodeEntities = (str) =>
  str
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&mdash;/g, "—")
    .replace(/&ndash;/g, "–")
    .replace(/&middot;|&#183;/g, "·");

const stripHtml = (html) =>
  decodeEntities(html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim());

const truncate = (text, max = 158) => {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return (lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).trim() + "…";
};

export function extractPageMeta(html, locale, slug) {
  const h1Match = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
  const rawTitle = h1Match ? stripHtml(h1Match[1]) : slug.replace(/-/g, " ");
  const title = rawTitle.includes("ZAP") ? rawTitle : `${rawTitle} | ZAP`;

  let description = "";
  const pMatches = html.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi);
  for (const m of pMatches) {
    const text = stripHtml(m[1]);
    if (text.length >= 25) {
      description = truncate(text);
      break;
    }
  }
  if (!description) description = `${rawTitle} — ZAP ZEAL ASPIRATION PARTNER ASIA CO., LTD.`;

  const path = `/${locale}/${slug}`;
  return {
    title,
    rawTitle,
    description,
    path,
    metadata: {
      title,
      description,
      alternates: {
        canonical: path,
        languages: {
          ja: `/ja/${slug}`,
          en: `/en/${slug}`,
          "zh-CN": `/zh/${slug}`,
          "x-default": `/ja/${slug}`,
        },
      },
      openGraph: {
        type: "website",
        siteName: "ZAP — ZEAL ASPIRATION PARTNER ASIA CO., LTD.",
        title,
        description,
        url: path,
        locale: locale === "zh" ? "zh_CN" : locale === "ja" ? "ja_JP" : "en_US",
        images: [{ url: "/img/h1.png", width: 1200, height: 630, alt: rawTitle }],
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: ["/img/h1.png"],
      },
    },
  };
}
