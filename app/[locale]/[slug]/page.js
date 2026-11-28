import { notFound } from "next/navigation";
import Page from "../../../components/Page";
import slugs from "../../../lib/slugs.json";
import { locales } from "../../../lib/i18n";

const all = [...slugs.filter((s) => s !== "home"), "contact"];
export const dynamic = "force-dynamic";
export const dynamicParams = false;
export function generateStaticParams() { return locales.flatMap((locale) => all.map((slug) => ({ locale, slug }))); }
export default function Sub({ params }) {
  if (!all.includes(params.slug)) notFound();
  return <Page locale={params.locale} slug={params.slug} />;
}
