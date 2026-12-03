/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: "/", destination: "/ja", permanent: false },
      { source: "/:locale/tour-cambodia", destination: "/:locale/service-tours", permanent: true },
    ];
  },
};
export default nextConfig;
