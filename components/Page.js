import Effects from "./Effects";

export const dynamic = "force-dynamic";

const pageContent = {
  en: {
    home: () => import("../lib/content/home.en.js"),
    contact: () => import("../lib/content/contact.en.js"),
    service_japan: () => import("../lib/content/service-japan.en.js"),
    service_global: () => import("../lib/content/service-global.en.js"),
    service_consulting: () => import("../lib/content/service-consulting.en.js"),
    service_tours: () => import("../lib/content/service-tours.en.js"),
    stays: () => import("../lib/content/stays.en.js"),
    business_network: () => import("../lib/content/business-network.en.js"),
    partnerships: () => import("../lib/content/partnerships.en.js"),
    why_foundation: () => import("../lib/content/why-foundation.en.js"),
    our_team: () => import("../lib/content/our-team.en.js"),
    case_studies: () => import("../lib/content/case-studies.en.js"),
    faq: () => import("../lib/content/faq.en.js"),
    locations: () => import("../lib/content/locations.en.js"),
    insights: () => import("../lib/content/insights.en.js"),
    careers: () => import("../lib/content/careers.en.js"),
    japan_info: () => import("../lib/content/japan-info.en.js"),
    service_information: () => import("../lib/content/service-information.en.js"),
    tour_angkor: () => import("../lib/content/tour-angkor.en.js"),
    tour_bali: () => import("../lib/content/tour-bali.en.js"),
    tour_cambodia: () => import("../lib/content/tour-cambodia.en.js"),
    tour_fuji: () => import("../lib/content/tour-fuji.en.js"),
    tour_indonesia: () => import("../lib/content/tour-indonesia.en.js"),
    tour_japan: () => import("../lib/content/tour-japan.en.js"),
    tour_koh_rong: () => import("../lib/content/tour-koh-rong.en.js"),
    tour_kyoto: () => import("../lib/content/tour-kyoto.en.js"),
    tour_nara: () => import("../lib/content/tour-nara.en.js"),
    tour_osaka: () => import("../lib/content/tour-osaka.en.js"),
    tour_phnom_penh: () => import("../lib/content/tour-phnom-penh.en.js"),
    tour_siem_reap: () => import("../lib/content/tour-siem-reap.en.js"),
    tour_tokyo: () => import("../lib/content/tour-tokyo.en.js"),
    tour_tonle_sap: () => import("../lib/content/tour-tonle-sap.en.js"),
  },
  ja: {
    home: () => import("../lib/content/home.ja.js"),
    contact: () => import("../lib/content/contact.ja.js"),
    service_japan: () => import("../lib/content/service-japan.ja.js"),
    service_global: () => import("../lib/content/service-global.ja.js"),
    service_consulting: () => import("../lib/content/service-consulting.ja.js"),
    service_tours: () => import("../lib/content/service-tours.ja.js"),
    stays: () => import("../lib/content/stays.ja.js"),
    business_network: () => import("../lib/content/business-network.ja.js"),
    partnerships: () => import("../lib/content/partnerships.ja.js"),
    why_foundation: () => import("../lib/content/why-foundation.ja.js"),
    our_team: () => import("../lib/content/our-team.ja.js"),
    case_studies: () => import("../lib/content/case-studies.ja.js"),
    faq: () => import("../lib/content/faq.ja.js"),
    locations: () => import("../lib/content/locations.ja.js"),
    insights: () => import("../lib/content/insights.ja.js"),
    careers: () => import("../lib/content/careers.ja.js"),
    japan_info: () => import("../lib/content/japan-info.ja.js"),
    service_information: () => import("../lib/content/service-information.ja.js"),
    tour_angkor: () => import("../lib/content/tour-angkor.ja.js"),
    tour_bali: () => import("../lib/content/tour-bali.ja.js"),
    tour_cambodia: () => import("../lib/content/tour-cambodia.ja.js"),
    tour_fuji: () => import("../lib/content/tour-fuji.ja.js"),
    tour_indonesia: () => import("../lib/content/tour-indonesia.ja.js"),
    tour_japan: () => import("../lib/content/tour-japan.ja.js"),
    tour_koh_rong: () => import("../lib/content/tour-koh-rong.ja.js"),
    tour_kyoto: () => import("../lib/content/tour-kyoto.ja.js"),
    tour_nara: () => import("../lib/content/tour-nara.ja.js"),
    tour_osaka: () => import("../lib/content/tour-osaka.ja.js"),
    tour_phnom_penh: () => import("../lib/content/tour-phnom-penh.ja.js"),
    tour_siem_reap: () => import("../lib/content/tour-siem-reap.ja.js"),
    tour_tokyo: () => import("../lib/content/tour-tokyo.ja.js"),
    tour_tonle_sap: () => import("../lib/content/tour-tonle-sap.ja.js"),
  },
  zh: {
    home: () => import("../lib/content/home.zh.js"),
    contact: () => import("../lib/content/contact.zh.js"),
    service_japan: () => import("../lib/content/service-japan.zh.js"),
    service_global: () => import("../lib/content/service-global.zh.js"),
    service_consulting: () => import("../lib/content/service-consulting.zh.js"),
    service_tours: () => import("../lib/content/service-tours.zh.js"),
    stays: () => import("../lib/content/stays.zh.js"),
    business_network: () => import("../lib/content/business-network.zh.js"),
    partnerships: () => import("../lib/content/partnerships.zh.js"),
    why_foundation: () => import("../lib/content/why-foundation.zh.js"),
    our_team: () => import("../lib/content/our-team.zh.js"),
    case_studies: () => import("../lib/content/case-studies.zh.js"),
    faq: () => import("../lib/content/faq.zh.js"),
    locations: () => import("../lib/content/locations.zh.js"),
    insights: () => import("../lib/content/insights.zh.js"),
    careers: () => import("../lib/content/careers.zh.js"),
    japan_info: () => import("../lib/content/japan-info.zh.js"),
    service_information: () => import("../lib/content/service-information.zh.js"),
    tour_angkor: () => import("../lib/content/tour-angkor.zh.js"),
    tour_bali: () => import("../lib/content/tour-bali.zh.js"),
    tour_cambodia: () => import("../lib/content/tour-cambodia.zh.js"),
    tour_fuji: () => import("../lib/content/tour-fuji.zh.js"),
    tour_indonesia: () => import("../lib/content/tour-indonesia.zh.js"),
    tour_japan: () => import("../lib/content/tour-japan.zh.js"),
    tour_koh_rong: () => import("../lib/content/tour-koh-rong.zh.js"),
    tour_kyoto: () => import("../lib/content/tour-kyoto.zh.js"),
    tour_nara: () => import("../lib/content/tour-nara.zh.js"),
    tour_osaka: () => import("../lib/content/tour-osaka.zh.js"),
    tour_phnom_penh: () => import("../lib/content/tour-phnom-penh.zh.js"),
    tour_siem_reap: () => import("../lib/content/tour-siem-reap.zh.js"),
    tour_tokyo: () => import("../lib/content/tour-tokyo.zh.js"),
    tour_tonle_sap: () => import("../lib/content/tour-tonle-sap.zh.js"),
  },
};

const slugToKey = (slug) => slug.replace(/-/g, "_");

export default async function Page({ locale, slug }) {
  const key = slugToKey(slug);
  const content = pageContent[locale] || pageContent.en;
  const pageLoader = content[key] || content.home;
  const { default: html } = await pageLoader();
  return (
    <main id="main-content">
      <div dangerouslySetInnerHTML={{ __html: html }} />
      <Effects locale={locale} slug={slug} />
    </main>
  );
}
