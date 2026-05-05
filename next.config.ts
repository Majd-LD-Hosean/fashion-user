import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  env: {
    HOST_API: "https://api.oliverfactory.com",
  },
  images: {
    domains: [
      "api.oliverfactory.com",
      "images.unsplash.com",
      "images.pexels.com",
    ],
  },
  // Windows / Desktop / OneDrive: native watchers often hang or conflict with AV.
  // Polling is slightly more CPU but reliably reaches "Ready".
  watchOptions: { pollIntervalMs: 1000 },
  webpack: (config, { dev }) => {
    if (dev && config.watchOptions?.ignored instanceof RegExp) {
      const prev = config.watchOptions.ignored;
      const nestedDashboard = /[\\/]fashion-dashboard-main[\\/]/;
      config.watchOptions = {
        ...config.watchOptions,
        ignored: new RegExp(
          `(?:${prev.source})|(?:${nestedDashboard.source})`,
          prev.flags,
        ),
      };
    }
    return config;
  },
};

export default nextConfig;
