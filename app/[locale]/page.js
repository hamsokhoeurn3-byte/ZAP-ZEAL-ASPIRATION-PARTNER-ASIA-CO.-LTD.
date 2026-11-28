import Page from "../../components/Page";

export const dynamic = "force-dynamic";

export default function Home({ params }) { return <Page locale={params.locale} slug="home" />; }
