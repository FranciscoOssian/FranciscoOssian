/** @type {import('next').NextConfig} */
module.exports = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'media.starlightcms.io',
        port: '',
        pathname: '/workspaces/foln/folndev/**',
      },
      {
        protocol: 'https',
        hostname: 'firebasestorage.googleapis.com',
        port: '',
        pathname: '/v0/b/foln-dev.appspot.com/**',
      },
    ],
  },
};
