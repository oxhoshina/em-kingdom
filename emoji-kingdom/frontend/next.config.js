module.exports = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    domains: ['example.com'], // Replace with your image domains
  },
  env: {
    SOLANA_NETWORK: process.env.SOLANA_NETWORK || 'devnet',
  },
};