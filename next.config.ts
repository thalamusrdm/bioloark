import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: '(?:www\\.)?terrarium\\.co\\.il' }],
        destination: 'https://www.bioloark.co.il/blog/terrarium-guide',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [{ type: 'host', value: '(?:www\\.)?terrariums\\.co\\.il' }],
        destination: `https://www.bioloark.co.il/category/${encodeURIComponent('טרריומים-מעוצבים')}`,
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
