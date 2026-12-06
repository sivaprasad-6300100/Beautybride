/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: ['10.196.222.223', '192.168.*.*', '10.*.*.*'],
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig