// Custom next/image loader for static export on GitHub Pages.
// next/image does not prepend basePath to local image srcs in static export,
// so we do it here. Remote URLs are returned untouched.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "/lucas-sadauskas-tennis";

export default function imageLoader({ src }) {
  if (/^https?:\/\//.test(src)) return src;
  return `${basePath}${src}`;
}
