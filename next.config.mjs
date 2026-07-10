/** @type {import('next').NextConfig} */

// GitHub Pages serves project sites from /<repo>/. Set the repo name here (or via
// NEXT_PUBLIC_BASE_PATH) so all assets, links and next/image URLs are prefixed.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "/lucas-sadauskas-tennis";

const nextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  assetPrefix: basePath,
  images: {
    loader: "custom",
    loaderFile: "./image-loader.js"
  }
};

export default nextConfig;
