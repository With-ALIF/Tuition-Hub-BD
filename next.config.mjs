/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    VITE_TELEGRAM_BOT_TOKEN:
      process.env.VITE_TELEGRAM_BOT_TOKEN ||
      process.env.NEXT_PUBLIC_TELEGRAM_BOT_TOKEN ||
      "",
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
