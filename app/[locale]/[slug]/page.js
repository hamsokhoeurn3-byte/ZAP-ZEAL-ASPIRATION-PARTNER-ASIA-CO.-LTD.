import { notFound } from "next/navigation";
import Page from "../../../components/Page";
import slugs from "../../../lib/slugs.json";
import { locales } from "../../../lib/i18n";

const all = [...slugs.filter((s) => s !== "home"), "contact"];
export const dynamic = "force-dynamic";
export const dynamicParams = false;
export function generateStaticParams() { return locales.flatMap((locale) => all.map((slug) => ({ locale, slug }))); }
export default async function Sub({ params }) {
  const { locale, slug } = await params;
  if (!all.includes(slug)) notFound();
  return <Page locale={locale} slug={slug} />;
}
