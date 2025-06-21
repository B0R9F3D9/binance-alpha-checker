import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
	experimental: {
		webpackMemoryOptimizations: true,
	},
	devIndicators: false,
	images: {
		remotePatterns: [
			{
				protocol: 'https',
				hostname: 'bin.bnbstatic.com',
			},
		],
	},
};

export default nextConfig;
