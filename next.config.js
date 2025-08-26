/** allow the same remote images your site uses now */
module.exports = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'img.freepik.com' },
      { protocol: 'https', hostname: 'beautyglow-lime.vercel.app' }
    ]
  }
}