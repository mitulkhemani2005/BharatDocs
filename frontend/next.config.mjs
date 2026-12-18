/** @type {import('next').NextConfig} */
const isDesktopBuild = process.env.BHARATDOCS_DESKTOP_BUILD === "1"
const isVercelBuild = process.env.BHARATDOCS_VERCEL_BUILD === "1" || process.env.VERCEL === "1"

const nextConfig = {
  // Local web builds are isolated from the desktop export's intermediate files.
  // Vercel's Next.js builder expects its production artifacts at .next.
  ...(isDesktopBuild ? { output: "export", distDir: ".next-desktop", assetPrefix: "./" } : { distDir: isVercelBuild ? ".next" : ".next-web" }),
}

export default nextConfig
