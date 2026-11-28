import Page from "../../components/Page";

export const dynamic = "force-dynamic";

export default async function Home({ params }) {
  const { locale } = await params;
  return <Page locale={locale} slug="home" />;
}
