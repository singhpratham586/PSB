/** @type {import("next").NextConfig} */
const config = {
  output: 'export',
  devIndicators: false,
  images: { unoptimized: true },
  experimental: { cpus: 3 },
}
export default config
