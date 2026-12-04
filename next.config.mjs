/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: "/", destination: "/ja", permanent: false },
      { source: "/privacy-policy", destination: "/en/privacy-policy", permanent: false },
      { source: "/terms-and-conditions", destination: "/en/terms-and-conditions", permanent: false },
      { source: "/:locale/tour-cambodia", destination: "/:locale/service-tours", permanent: true },
      { source: "/:locale/tour-phnom-penh-amazing", destination: "/:locale/tour-phnom-penh", permanent: true },
      { source: "/:locale/tour-phnom-penh-vital-discovery", destination: "/:locale/tour-phnom-penh", permanent: true },
      { source: "/:locale/tour-phnom-penh-royal-palace", destination: "/:locale/tour-phnom-penh-half-day", permanent: true },
      { source: "/:locale/tour-phnom-penh-museum-wat-phnom", destination: "/:locale/tour-phnom-penh-half-day", permanent: true },
      { source: "/:locale/tour-bokor-mountain", destination: "/:locale/service-tours", permanent: true },
      { source: "/:locale/tour-kampot-kep", destination: "/:locale/service-tours", permanent: true },
    ];
  },
};
export default nextConfig;
