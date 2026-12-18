/** @type {import('next').NextConfig} */
const isDesktopBuild = process.env.BHARATDOCS_DESKTOP_BUILD === "1"

const nextConfig = {
  // Next's static export uses .next for its intermediate build. Keep the
  // public website's runnable production build in its own directory.
  ...(isDesktopBuild ? { output: "export", distDir: ".next-desktop", assetPrefix: "./" } : { distDir: ".next-web" }),
}

export default nextConfig
