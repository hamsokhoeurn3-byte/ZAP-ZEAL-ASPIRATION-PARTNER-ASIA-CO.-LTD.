import { notFound } from "next/navigation";
import Page, { loadPageHtml } from "../../../components/Page";
import slugs from "../../../lib/slugs.json";
import { locales } from "../../../lib/i18n";
import { extractPageMeta } from "../../../lib/seo";

const all = [...slugs.filter((s) => s !== "home"), "contact"];
export const dynamic = "force-dynamic";
export const dynamicParams = false;
export function generateStaticParams() { return locales.flatMap((locale) => all.map((slug) => ({ locale, slug }))); }

export async function generateMetadata({ params }) {
  const { locale, slug } = await params;
  if (!locales.includes(locale) || !all.includes(slug)) notFound();
  const html = await loadPageHtml(locale, slug);
  return extractPageMeta(html, locale, slug).metadata;
}

export default async function Sub({ params }) {
  const { locale, slug } = await params;
  if (!locales.includes(locale) || !all.includes(slug)) notFound();
  const html = await loadPageHtml(locale, slug);
  const { rawTitle } = extractPageMeta(html, locale, slug);
  const homeLabel = locale === "ja" ? "ホーム" : locale === "zh" ? "首页" : "Home";
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: homeLabel, item: `https://zapartner.com/${locale}` },
      { "@type": "ListItem", position: 2, name: rawTitle, item: `https://zapartner.com/${locale}/${slug}` },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Page locale={locale} slug={slug} />
    </>
  );
}
